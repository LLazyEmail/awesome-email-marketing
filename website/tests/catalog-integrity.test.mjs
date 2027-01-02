// Run from website/: node --test tests/*.test.mjs
// Generates the public catalog in a temporary copy, leaving the working tree unchanged.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import os from 'node:os';
import path from 'node:path';
import {after, describe, test} from 'node:test';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const website = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.resolve(website, '..');
const docsRoot = path.join(website, 'docs');
const requireWebsite = createRequire(path.join(website, 'package.json'));
// Use the same YAML parser that Docusaurus uses to read frontmatter.
const requireDocusaurusDocs = createRequire(
  requireWebsite.resolve('@docusaurus/plugin-content-docs'),
);
const yaml = requireDocusaurusDocs('js-yaml');

const read = (base, file) => fs.readFileSync(path.join(base, file), 'utf8');
const json = (base, file) => JSON.parse(read(base, file));
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const exists = (base, file) => {
  const full = path.resolve(base, file);
  return full.startsWith(base + path.sep) && fs.existsSync(full) && fs.statSync(full).isFile();
};

function walk(dir, base = dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory()
      ? walk(full, base)
      : [path.relative(base, full).split(path.sep).join('/')];
  });
}

function duplicates(values) {
  const seen = new Set();
  const repeated = new Set();
  for (const value of values) {
    if (seen.has(value)) repeated.add(value);
    seen.add(value);
  }
  return [...repeated];
}

function isHttpUrl(value) {
  if (!text(value)) return false;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

const docFiles = walk(docsRoot);
const docs = new Map();
const frontmatterErrors = [];
for (const file of docFiles.filter((f) => /\.mdx?$/.test(f))) {
  try {
    const source = read(docsRoot, file).replace(/^\uFEFF/, '');
    const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    assert.ok(match, 'missing or unterminated frontmatter');
    const data = yaml.load(match[1]);
    assert.ok(data && typeof data === 'object' && !Array.isArray(data), 'frontmatter must be a mapping');
    docs.set(file, {data, body: source.slice(match[0].length)});
  } catch (error) {
    frontmatterErrors.push(`${file}: ${error.message}`);
    docs.set(file, {data: {}, body: read(docsRoot, file)});
  }
}

const hidden = (file) => file.split('/').some((part) => part.startsWith('_'));
const docIds = new Map();
for (const [file, {data}] of docs) {
  if (hidden(file)) continue;
  const inferred = file.replace(/\.mdx?$/, '');
  const dir = path.posix.dirname(inferred);
  const id = data.id
    ? (dir === '.' ? data.id : `${dir}/${data.id}`)
    : inferred;
  docIds.set(id, file);
}

const routes = new Map();
function defaultRoute(id) {
  return `/docs/${id === 'index' ? '' : id.replace(/\/index$/, '')}`;
}
for (const [id, file] of docIds) {
  const {slug} = docs.get(file).data;
  let route = defaultRoute(id);
  if (typeof slug === 'string') {
    if (slug.startsWith('/')) route = `/docs${slug}`;
    else route = path.posix.join(path.posix.dirname(defaultRoute(id)), slug);
  }
  route = route.replace(/\/+$/, '');
  routes.set(route, [...(routes.get(route) ?? []), file]);
}

const readme = read(root, 'README.md');
const headings = new Set(
  readme.split(/\r?\n/)
    .map((line) => line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/)?.[1])
    .filter(Boolean),
);

describe('documentation and sidebar', () => {
  test('every docs page has parseable frontmatter, a title, and a description', () => {
    assert.ok(docIds.size > 0, 'no documentation pages found');
    assert.deepEqual(frontmatterErrors, []);
    const errors = [];
    for (const [file, {data}] of docs) {
      for (const key of ['title', 'description']) {
        if (!text(data[key])) errors.push(`${file}: ${key} must be a non-empty string`);
      }
    }
    assert.deepEqual(errors, []);
  });

  test('optional docs metadata has the expected types', () => {
    const errors = [];
    for (const [file, {data}] of docs) {
      for (const key of ['sidebar_label', 'category', 'slug', 'image']) {
        if (key in data && !text(data[key])) errors.push(`${file}: invalid ${key}`);
      }
      for (const key of ['keywords', 'topics', 'audience']) {
        if (key in data && !(Array.isArray(data[key]) && data[key].every(text))) {
          errors.push(`${file}: ${key} must be a list of non-empty strings`);
        }
      }
      for (const key of ['draft', 'unlisted', 'hide_title', 'hide_table_of_contents']) {
        if (key in data && typeof data[key] !== 'boolean') errors.push(`${file}: ${key} must be boolean`);
      }
      for (const key of ['sidebar_position', 'toc_min_heading_level', 'toc_max_heading_level']) {
        if (key in data && !Number.isFinite(data[key])) errors.push(`${file}: ${key} must be a number`);
      }
    }
    assert.deepEqual(errors, []);
  });

  test('published docs pages have unique routes', () => {
    const conflicts = [...routes]
      .map(([route, files]) => [route, files.filter((f) => docs.get(f).data.draft !== true)])
      .filter(([, files]) => files.length > 1);
    assert.deepEqual(conflicts, []);
  });

  test('frontmatter images and category metadata point to existing content', () => {
    const errors = [];
    for (const [file, {data}] of docs) {
      const image = data.image;
      if (!text(image) || isHttpUrl(image)) continue;
      const local = image.startsWith('./') || image.startsWith('../')
        ? path.posix.join(path.posix.dirname(file), image)
        : null;
      const found = local
        ? exists(docsRoot, local)
        : exists(path.join(website, 'static'), image.replace(/^\//, ''));
      if (!found) errors.push(`${file}: missing image ${image}`);
    }
    for (const file of docFiles.filter((f) => path.posix.basename(f) === '_category_.json')) {
      try {
        const category = json(docsRoot, file);
        if (category.label !== undefined && !text(category.label)) errors.push(`${file}: invalid label`);
        const dir = path.posix.dirname(file);
        const linked = category.link?.id;
        // Autogenerated categories can refer to docs relative to their own directory.
        if (category.link?.type === 'doc' && !docIds.has(linked) && !docIds.has(path.posix.join(dir, linked ?? ''))) {
          errors.push(`${file}: missing linked doc ${category.link.id}`);
        }
      } catch (error) {
        errors.push(`${file}: ${error.message}`);
      }
    }
    assert.deepEqual(errors, []);
  });

  function sidebarReferences() {
    const source = read(website, 'sidebars.ts');
    const match = source.match(/const\s+sidebars\s*:\s*SidebarsConfig\s*=\s*(\{[\s\S]*\});\s*export default sidebars;/);
    assert.ok(match, 'unable to read the sidebar configuration object');
    const config = vm.runInNewContext(`(${match[1]})`, Object.create(null), {timeout: 1000});
    const references = [];
    const listItems = [];
    const errors = [];
    function visit(item, sidebar) {
      if (typeof item === 'string') {
        references.push(item);
        listItems.push(`${sidebar}:${item}`);
      } else if (item?.type === 'category') {
        if (!text(item.label)) errors.push(`${sidebar}: category without a label`);
        if (!Array.isArray(item.items)) errors.push(`${sidebar}: category ${item.label} without items`);
        else item.items.forEach((child) => visit(child, sidebar));
        if (item.link?.type === 'doc') references.push(item.link.id);
      } else if (item?.type === 'doc' || item?.type === 'ref') {
        references.push(item.id);
        if (item.type === 'doc') listItems.push(`${sidebar}:${item.id}`);
      } else if (item?.type === 'autogenerated') {
        const dir = path.join(docsRoot, item.dirName ?? '');
        if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
          errors.push(`${sidebar}: missing autogenerated directory ${item.dirName}`);
        }
      } else if (item?.type === 'link') {
        if (!text(item.href)) errors.push(`${sidebar}: external link without href`);
      } else {
        errors.push(`${sidebar}: unsupported sidebar item ${JSON.stringify(item)}`);
      }
    }
    for (const [name, items] of Object.entries(config)) {
      assert.ok(Array.isArray(items), `sidebar ${name} must be a list`);
      items.forEach((item) => visit(item, name));
    }
    return {references, listItems, errors};
  }

  test('sidebar entries reference existing docs and directories', () => {
    const {references, errors} = sidebarReferences();
    assert.ok(references.length > 0, 'sidebar contains no docs');
    const missing = references.filter((id) => !docIds.has(id)).map((id) => `missing sidebar doc: ${id}`);
    assert.deepEqual([...errors, ...missing], []);
  });

  test('sidebar list items are not repeated', () => {
    // Category links may intentionally point to the first item in that category.
    assert.deepEqual(duplicates(sidebarReferences().listItems), []);
  });
});

const pilot = json(root, 'data/catalog.json');
const generatorSource = read(root, 'scripts/generate-from-catalog.py');
const mappingBlock = generatorSource.match(/SECTION_TO_DOCS\s*=\s*\{([\s\S]*?)\n\}/);
assert.ok(mappingBlock, 'pilot generator is missing SECTION_TO_DOCS');
const sectionToDocs = Object.fromEntries(
  [...mappingBlock[1].matchAll(/^\s*"([^"]+)"\s*:\s*"([^"]+)"\s*,?\s*$/gm)]
    .map((m) => [m[1], m[2]]),
);

describe('pilot catalog', () => {
  test('committed JSON matches the YAML source', () => {
    assert.equal(pilot.source, 'data/catalog.yml');
    const source = yaml.load(read(root, pilot.source)) ?? {};
    assert.deepEqual(
      pilot.entries,
      source.entries ?? [],
      'data/catalog.json is out of sync; run python3 scripts/generate-from-catalog.py',
    );
  });

  test('entries have valid fields and no duplicate URLs', () => {
    assert.ok(Array.isArray(pilot.entries));
    const errors = [];
    pilot.entries.forEach((entry, index) => {
      const label = `entry ${index + 1}`;
      for (const key of ['name', 'description', 'section']) {
        if (!text(entry?.[key])) errors.push(`${label}: invalid ${key}`);
      }
      if (!isHttpUrl(entry?.url)) errors.push(`${label}: invalid HTTP(S) URL`);
      if (!Array.isArray(entry?.tags) || !entry.tags.every(text)) errors.push(`${label}: invalid tags`);
      else if (duplicates(entry.tags).length) errors.push(`${label}: duplicate tags`);
      if (entry?.disclosure != null && !text(entry.disclosure)) errors.push(`${label}: invalid disclosure`);
    });
    assert.deepEqual(errors, []);
    assert.deepEqual(duplicates(pilot.entries.map((e) => e.url.replace(/\/+$/, ''))), []);
  });

  test('generator section mappings target README headings and docs pages', () => {
    assert.ok(Object.keys(sectionToDocs).length > 0);
    const errors = [];
    for (const [section, file] of Object.entries(sectionToDocs)) {
      if (!headings.has(section)) errors.push(`missing README heading: ${section}`);
      if (!exists(root, file)) errors.push(`${section}: missing docs page ${file}`);
    }
    for (const entry of pilot.entries) {
      if (!headings.has(entry.section)) errors.push(`${entry.name}: unknown README section ${entry.section}`);
    }
    assert.deepEqual(errors, []);
  });

  test('contributor guide maps sections to existing docs pages', () => {
    const guide = read(root, 'AGENTS.md');
    const targets = [...guide.matchAll(/^\|[^\n]*?\|\s*`(website\/docs\/[^`]+)`\s*\|\s*$/gm)]
      .map((m) => m[1]);
    assert.ok(targets.length > 0, 'AGENTS.md section map is empty or unreadable');
    assert.deepEqual(targets.filter((file) => !exists(root, file)), []);
  });
});

describe('generated public catalog', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'aem-catalog-'));
  after(() => fs.rmSync(temp, {recursive: true, force: true}));
  fs.mkdirSync(path.join(temp, 'scripts'));
  fs.mkdirSync(path.join(temp, 'src/data'), {recursive: true});
  fs.copyFileSync(path.join(website, 'scripts/generate-catalog.mjs'), path.join(temp, 'scripts/generate-catalog.mjs'));
  fs.cpSync(docsRoot, path.join(temp, 'docs'), {recursive: true});
  fs.copyFileSync(path.join(website, 'src/data/glossary.json'), path.join(temp, 'src/data/glossary.json'));
  execFileSync(process.execPath, [path.join(temp, 'scripts/generate-catalog.mjs')], {
    cwd: temp,
    encoding: 'utf8',
    timeout: 30000,
  });

  const api = (file) => json(temp, `static/api/v1/${file}`);
  const catalog = api('catalog.json');

  test('every configured source page exists and points to a docs route', () => {
    // The generator silently skips missing source files. Stub pages may contain no entries yet.
    const source = read(website, 'scripts/generate-catalog.mjs');
    const sources = [...source.matchAll(/\bfile:\s*'([^']+)',\s*section:\s*'([^']+)',\s*page:\s*'([^']+)'/g)];
    const original = source.split('const TAG_RULES')[0];
    const declared = [...original.matchAll(/^\s+file:\s*/gm)].length;
    assert.ok(sources.length > 0, 'no catalog sources found');
    assert.equal(sources.length, declared, 'unable to read every catalog source');
    const errors = [];
    for (const [, file, section, page] of sources) {
      if (![...docIds.values()].includes(file)) {
        errors.push(`missing source: ${file}`);
        continue;
      }
      if (!routes.has(page)) errors.push(`${file}: unknown source page ${page}`);
      for (const item of catalog.items.filter((entry) => entry.sourceFile === file)) {
        if (item.section !== section || item.sourcePage !== page) {
          errors.push(`${file}: generated entry does not match its source configuration`);
        }
      }
    }
    assert.deepEqual(errors, []);
  });

  test('catalog resources have valid fields and are deduplicated', () => {
    assert.ok(Array.isArray(catalog.items) && catalog.items.length > 0);
    const errors = [];
    for (const item of catalog.items) {
      const label = `${item.sourceFile}: ${item.name}`;
      if (!text(item.id)) errors.push(`${label}: empty id`);
      if (!text(item.name)) errors.push(`${label}: empty name`);
      if (!text(item.url)) errors.push(`${label}: empty URL`);
      if (typeof item.description !== 'string') errors.push(`${label}: invalid description`);
      if (!['active', 'discontinued'].includes(item.status)) errors.push(`${label}: invalid status`);
      if (typeof item.hasFreeTier !== 'boolean') errors.push(`${label}: invalid hasFreeTier`);
      if (!Array.isArray(item.tags) || !item.tags.every(text) || duplicates(item.tags).length) {
        errors.push(`${label}: invalid or duplicate tags`);
      }
    }
    assert.deepEqual(errors, []);
    const keys = catalog.items.map((item) => `${item.name.toLowerCase()}::${item.url.replace(/\/$/, '')}`);
    assert.deepEqual(duplicates(keys), []);
  });

  test('catalog resources come from the docs pages they identify', () => {
    const errors = [];
    for (const item of catalog.items) {
      const doc = docs.get(item.sourceFile);
      if (!doc) errors.push(`${item.name}: missing source file ${item.sourceFile}`);
      else if (!doc.body.includes(item.url)) errors.push(`${item.name}: URL not found in ${item.sourceFile}`);
      if (!routes.has(item.sourcePage)) errors.push(`${item.name}: unknown source page ${item.sourcePage}`);
    }
    assert.deepEqual(errors, []);
  });

  test('catalog URLs are HTTP(S) links or existing internal pages', () => {
    const staticPages = new Set(
      walk(path.join(website, 'src/pages'))
        .filter((f) => /\.(tsx?|jsx?|mdx?)$/.test(f))
        .map((f) => `/${f.replace(/\.[^.]+$/, '').replace(/(^|\/)index$/, '')}`),
    );
    const errors = [];
    for (const item of catalog.items) {
      if (isHttpUrl(item.url)) continue;
      const url = item.url.split(/[?#]/)[0];
      let target;
      if (url.startsWith('/') && !url.startsWith('//')) target = url;
      else if (url.startsWith('./') || url.startsWith('../')) {
        target = path.posix.resolve(item.sourcePage, '..', url);
      }
      if (target) target = target.replace(/\/+$/, '') || '/';
      const markdownTarget = target?.replace(/\.mdx?$/, '');
      const found = target && (
        routes.has(target) ||
        routes.has(markdownTarget) ||
        staticPages.has(target)
      );
      if (!found) errors.push(`${item.sourceFile}: unsupported or broken URL ${item.url}`);
    }
    assert.deepEqual(errors, []);
  });

  test('metrics and exported tags agree with the catalog', () => {
    const metrics = api('metrics.json');
    const tags = [...new Set(catalog.items.flatMap((item) => item.tags))].sort();
    assert.deepEqual(catalog.tags, tags);
    assert.equal(metrics.resources, catalog.items.length);
    assert.equal(metrics.tags, tags.length);
    assert.equal(metrics.docsPages, docFiles.filter((f) => /\.mdx?$/.test(f)).length);
    const sections = {};
    for (const item of catalog.items) sections[item.section] = (sections[item.section] ?? 0) + 1;
    assert.deepEqual(metrics.bySection, sections);
    assert.equal(metrics.sections, Object.keys(sections).length);
    assert.deepEqual(
      metrics.byTag,
      Object.fromEntries(tags.map((tag) => [tag, catalog.items.filter((item) => item.tags.includes(tag)).length])),
    );
    assert.deepEqual(json(temp, 'src/data/catalog.json'), catalog);
  });

  test('filtered API endpoints contain exactly the matching resources', () => {
    assert.deepEqual(api('tools.json').items, catalog.items.filter((item) => item.section === 'tools'));
    const tagFiles = fs.readdirSync(path.join(temp, 'static/api/v1/tags'));
    assert.ok(tagFiles.length > 0);
    for (const file of tagFiles) {
      const filtered = api(`tags/${file}`);
      assert.equal(file, `${filtered.tag}.json`);
      assert.deepEqual(filtered.items, catalog.items.filter((item) => item.tags.includes(filtered.tag)));
    }
  });

  test('OpenAPI documents every generated API endpoint', () => {
    const spec = api('openapi.json');
    assert.match(spec.openapi, /^3\./);
    const endpoints = walk(path.join(temp, 'static/api/v1'))
      .filter((f) => f.endsWith('.json') && !['openapi.json', 'docs-pages.json', 'industry-leaders.json'].includes(f))
      .map((f) => `/${f.replace(/^tags\/.*\.json$/, 'tags/{tag}.json')}`);
    assert.ok(endpoints.length > 0);
    assert.deepEqual([...new Set(endpoints)].filter((endpoint) => !spec.paths[endpoint]?.get), []);
    const generatedTags = fs.readdirSync(path.join(temp, 'static/api/v1/tags'))
      .map((f) => f.replace(/\.json$/, '')).sort();
    const tagParam = spec.paths['/tags/{tag}.json'].get.parameters.find((p) => p.name === 'tag');
    assert.deepEqual([...tagParam.schema.enum].sort(), generatedTags);
  });

  test('glossary export preserves unique, non-empty terms', () => {
    const glossary = json(website, 'src/data/glossary.json');
    assert.ok(Array.isArray(glossary) && glossary.length > 0);
    const invalid = glossary.filter((entry) => !text(entry.term) || !text(entry.definition));
    assert.deepEqual(invalid, []);
    assert.deepEqual(duplicates(glossary.map((entry) => entry.term.trim().toLowerCase())), []);
    assert.deepEqual(api('glossary.json').items, glossary);
  });
});
