#!/usr/bin/env node
/**
 * Parse curated markdown lists into a tagged catalog + public API JSON.
 * Enhanced with richer item fields, filtered endpoints, and OpenAPI.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const websiteRoot = path.resolve(__dirname, '..');
const docsRoot = path.join(websiteRoot, 'docs');

const SOURCES = [
  {
    file: 'tools/newsletter-platforms.md',
    section: 'tools',
    page: '/docs/tools/newsletter-platforms',
    baseTags: ['newsletter', 'esp'],
    category: 'newsletter-platforms',
  },
  {
    file: 'tools/self-hosted-esp.md',
    section: 'tools',
    page: '/docs/tools/self-hosted-esp',
    baseTags: ['self-hosted', 'esp', 'open-source'],
    category: 'self-hosted-esp',
  },
  {
    file: 'tools/email-builders.md',
    section: 'tools',
    page: '/docs/tools/email-builders',
    baseTags: ['templates', 'builders'],
    category: 'email-builders',
  },
  {
    file: 'tools/deliverability-tools.md',
    section: 'tools',
    page: '/docs/tools/deliverability-tools',
    baseTags: ['deliverability', 'checker'],
    category: 'deliverability-tools',
  },
  {
    file: 'tools/growth-automation-tools.md',
    section: 'tools',
    page: '/docs/tools/growth-automation-tools',
    baseTags: ['automation'],
    category: 'growth-automation-tools',
  },
  {
    file: 'tools/email-service-providers.md',
    section: 'tools',
    page: '/docs/tools/email-service-providers',
    baseTags: ['esp', 'newsletter'],
    category: 'email-service-providers',
  },
  {
    file: 'tools/ecommerce.md',
    section: 'tools',
    page: '/docs/tools/ecommerce',
    baseTags: ['ecommerce', 'esp'],
    category: 'ecommerce',
  },
  {
    file: 'tools/automation-platforms.md',
    section: 'tools',
    page: '/docs/tools/automation-platforms',
    baseTags: ['automation'],
    category: 'automation-platforms',
  },
  {
    file: 'tools/email-work-tools.md',
    section: 'tools',
    page: '/docs/tools/email-work-tools',
    baseTags: ['utility', 'checker'],
    category: 'email-work-tools',
  },
  {
    file: 'tools/open-source-tools.md',
    section: 'tools',
    page: '/docs/tools/open-source-tools',
    baseTags: ['open-source', 'esp'],
    category: 'open-source-tools',
  },
  {
    file: 'tools/transactional-email-apis.md',
    section: 'tools',
    page: '/docs/tools/transactional-email-apis',
    baseTags: ['transactional', 'api'],
  },
  {
    file: 'tools/sms-multichannel.md',
    section: 'tools',
    page: '/docs/tools/sms-multichannel',
    baseTags: ['sms', 'multichannel'],
  },
  {
    file: 'tools/crm-cdp.md',
    section: 'tools',
    page: '/docs/tools/crm-cdp',
    baseTags: ['crm', 'cdp'],
  },
  {
    file: 'tools/analytics-attribution.md',
    section: 'tools',
    page: '/docs/tools/analytics-attribution',
    baseTags: ['analytics', 'attribution'],
  },
  {
    file: 'tools/cold-email-outbound.md',
    section: 'tools',
    page: '/docs/tools/cold-email-outbound',
    baseTags: ['cold-email', 'outbound'],
  },
  {
    file: 'tools/email-verification-enrichment.md',
    section: 'tools',
    page: '/docs/tools/email-verification-enrichment',
    baseTags: ['verification', 'enrichment'],
  },
  {
    file: 'tools/landing-pages-forms.md',
    section: 'tools',
    page: '/docs/tools/landing-pages-forms',
    baseTags: ['landing-pages', 'forms'],
  },
  {
    file: 'tools/ai-email-tools.md',
    section: 'tools',
    page: '/docs/tools/ai-email-tools',
    baseTags: ['ai', 'content'],
  },
  {
    file: 'tools/ai-agents-email.md',
    section: 'tools',
    page: '/docs/tools/ai-agents-email',
    baseTags: ['ai', 'agents', 'mcp'],
  },
  {
    file: 'tools/inbox-placement-testing.md',
    section: 'tools',
    page: '/docs/tools/inbox-placement-testing',
    baseTags: ['deliverability', 'testing'],
  },
  {
    file: 'tools/preference-centers-consent.md',
    section: 'tools',
    page: '/docs/tools/preference-centers-consent',
    baseTags: ['consent', 'privacy'],
  },
  {
    file: 'tools/customer-success-inapp.md',
    section: 'tools',
    page: '/docs/tools/customer-success-inapp',
    baseTags: ['customer-success', 'in-app'],
  },
  {
    file: 'tools/open-source-analytics-cdp.md',
    section: 'tools',
    page: '/docs/tools/open-source-analytics-cdp',
    baseTags: ['open-source', 'analytics', 'cdp'],
  },
  {
    file: 'development/checkers.md',
    section: 'development',
    page: '/docs/development/checkers',
    baseTags: ['checker', 'development'],
    category: 'checkers',
  },
  {
    file: 'development/github-email-templates.md',
    section: 'development',
    page: '/docs/development/github-email-templates',
    baseTags: ['templates', 'github', 'development'],
    category: 'github-email-templates',
  },
  {
    file: 'development/github-frameworks.md',
    section: 'development',
    page: '/docs/development/github-frameworks',
    baseTags: ['github', 'development', 'open-source'],
    category: 'github-frameworks',
  },
  {
    file: 'development/github-infrastructure.md',
    section: 'development',
    page: '/docs/development/github-infrastructure',
    baseTags: ['github', 'development'],
    category: 'github-infrastructure',
  },
  {
    file: 'development/cool-projects.md',
    section: 'development',
    page: '/docs/development/cool-projects',
    baseTags: ['github', 'development', 'open-source'],
    category: 'cool-projects',
  },
  {
    file: 'development/related-repositories.md',
    section: 'development',
    page: '/docs/development/related-repositories',
    baseTags: ['github', 'development'],
    category: 'related-repositories',
  },
];

const TAG_RULES = [
  {tag: 'open-source', pattern: /open[-\s]?source|self[-\s]?hosted|github\.com/i},
  {tag: 'self-hosted', pattern: /self[-\s]?hosted|self hosted/i},
  {tag: 'free', pattern: /\bfree\b|no signup|no cost|freemium/i},
  {tag: 'ses', pattern: /\bSES\b|Amazon SES|aws/i},
  {tag: 'cold-email', pattern: /cold email|outbound|deliverability infrastructure/i},
  {tag: 'transactional', pattern: /transactional/i},
  {tag: 'automation', pattern: /automation|automate|workflow|drip|lifecycle/i},
  {tag: 'ecommerce', pattern: /e-?commerce|shopify|woocommerce|klaviyo/i},
  {tag: 'newsletter', pattern: /newsletter|substack|revue|buttondown/i},
  {tag: 'deliverability', pattern: /deliverability|spam|dkim|spf|dmarc|warmup|warm-up/i},
  {tag: 'templates', pattern: /template/i},
  {tag: 'checker', pattern: /check|validator|grader|lint/i},
  {tag: 'cli', pattern: /\bCLI\b|command line|npm i -g/i},
];

const ITEM_RE =
  /^\s*[-*]\s+\[([^\]]+)\]\(([^)]+)\)(?:\s*[-–—:]\s*(.+))?$/;

function inferTags(name, description, url, baseTags) {
  const haystack = `${name} ${description || ''} ${url}`;
  const tags = new Set(baseTags);
  for (const rule of TAG_RULES) {
    if (rule.pattern.test(haystack)) {
      tags.add(rule.tag);
    }
  }
  if (url.includes('github.com')) {
    tags.add('github');
  }
  return [...tags].sort();
}

function inferExtra(name, description, url) {
  const haystack = `${name} ${description || ''} ${url}`.toLowerCase();
  const status = /discontinued|archived|sunset/i.test(description || '') ? 'discontinued' : 'active';
  const hasFreeTier = /\bfree\b|freemium|no signup|no cost/i.test(haystack);
  return { status, hasFreeTier };
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function parseFile(source) {
  const fullPath = path.join(docsRoot, source.file);
  if (!fs.existsSync(fullPath)) {
    return [];
  }
  const text = fs.readFileSync(fullPath, 'utf8');
  const items = [];
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(ITEM_RE);
    if (!match) {
      continue;
    }
    const [, name, url, description = ''] = match;
    const extra = inferExtra(name, description, url);
    items.push({
      id: slugify(name),
      name: name.trim(),
      url: url.trim(),
      description: description.trim(),
      section: source.section,
      sourcePage: source.page,
      sourceFile: source.file,
      category: source.category,
      tags: inferTags(name, description, url, source.baseTags),
      status: extra.status,
      hasFreeTier: extra.hasFreeTier,
    });
  }
  return items;
}

function dedupe(items) {
  const byKey = new Map();
  for (const item of items) {
    const key = `${item.name.toLowerCase()}::${item.url.replace(/\/$/, '')}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, item);
      continue;
    }
    existing.tags = [...new Set([...existing.tags, ...item.tags])].sort();
    if (!existing.description && item.description) {
      existing.description = item.description;
    }
    if (item.hasFreeTier) existing.hasFreeTier = true;
  }
  return [...byKey.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function countDocs() {
  let count = 0;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.mdx?$/.test(entry.name) && entry.name !== '_category_.json') {
        count += 1;
      }
    }
  };
  walk(docsRoot);
  return count;
}

const catalog = dedupe(SOURCES.flatMap(parseFile));
const allTags = [...new Set(catalog.flatMap((item) => item.tags))].sort();
const bySection = catalog.reduce((acc, item) => {
  acc[item.section] = (acc[item.section] || 0) + 1;
  return acc;
}, {});
const byTag = allTags.reduce((acc, tag) => {
  acc[tag] = catalog.filter((item) => item.tags.includes(tag)).length;
  return acc;
}, {});

const generatedAt = new Date().toISOString();
const metrics = {
  generatedAt,
  resources: catalog.length,
  tags: allTags.length,
  docsPages: countDocs(),
  sections: Object.keys(bySection).length,
  bySection,
  byTag,
};

const glossaryPath = path.join(websiteRoot, 'src/data/glossary.json');
const glossary = JSON.parse(fs.readFileSync(glossaryPath, 'utf8'));

const payload = {
  version: '1.1.0',
  generatedAt,
  name: 'Awesome Email Marketing catalog',
  homepage: 'https://llazyemail.github.io/awesome-email-marketing/',
  repository: 'https://github.com/LLazyEmail/awesome-email-marketing',
  tags: allTags,
  items: catalog,
};

const apiDir = path.join(websiteRoot, 'static/api/v1');
fs.mkdirSync(apiDir, {recursive: true});
fs.mkdirSync(path.join(websiteRoot, 'src/data'), {recursive: true});

// Main catalog
fs.writeFileSync(
  path.join(apiDir, 'catalog.json'),
  `${JSON.stringify(payload, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(websiteRoot, 'src/data/catalog.json'),
  `${JSON.stringify(payload, null, 2)}\n`,
);

// Metrics & glossary
fs.writeFileSync(
  path.join(apiDir, 'metrics.json'),
  `${JSON.stringify(metrics, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(apiDir, 'glossary.json'),
  `${JSON.stringify({version: '1.0.0', generatedAt, items: glossary}, null, 2)}\n`,
);

// Filtered endpoints
const toolsOnly = { ...payload, items: catalog.filter(i => i.section === 'tools') };
fs.writeFileSync(
  path.join(apiDir, 'tools.json'),
  `${JSON.stringify(toolsOnly, null, 2)}\n`,
);

const popularTags = ['esp', 'automation', 'deliverability', 'open-source', 'self-hosted', 'newsletter', 'transactional'];
const tagsDir = path.join(apiDir, 'tags');
fs.mkdirSync(tagsDir, {recursive: true});
for (const tag of popularTags) {
  const filtered = {
    version: '1.1.0',
    generatedAt,
    tag,
    items: catalog.filter(i => i.tags.includes(tag)),
  };
  fs.writeFileSync(
    path.join(tagsDir, `${tag}.json`),
    `${JSON.stringify(filtered, null, 2)}\n`,
  );
}

// OpenAPI spec
const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'Awesome Email Marketing Catalog API',
    version: '1.1.0',
    description: 'Static JSON API for the curated Awesome Email Marketing catalog of tools, resources, and industry content.',
    contact: {
      url: 'https://github.com/LLazyEmail/awesome-email-marketing',
    },
  },
  servers: [
    {
      url: 'https://llazyemail.github.io/awesome-email-marketing/api/v1',
    },
  ],
  paths: {
    '/catalog.json': {
      get: {
        summary: 'Full catalog',
        responses: {
          '200': {
            description: 'Full tagged catalog',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Catalog' },
              },
            },
          },
        },
      },
    },
    '/tools.json': {
      get: {
        summary: 'Tools section only',
        responses: { '200': { description: 'Tools-only catalog' } },
      },
    },
    '/metrics.json': {
      get: {
        summary: 'Catalog metrics',
        responses: { '200': { description: 'Counts by section and tag' } },
      },
    },
    '/glossary.json': {
      get: {
        summary: 'Glossary terms',
        responses: { '200': { description: 'Glossary' } },
      },
    },
    '/tags/{tag}.json': {
      get: {
        summary: 'Items filtered by tag',
        parameters: [
          {
            name: 'tag',
            in: 'path',
            required: true,
            schema: { type: 'string', enum: popularTags },
          },
        ],
        responses: { '200': { description: 'Tagged items' } },
      },
    },
  },
  components: {
    schemas: {
      CatalogItem: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          url: { type: 'string' },
          description: { type: 'string' },
          section: { type: 'string' },
          sourcePage: { type: 'string' },
          sourceFile: { type: 'string' },
          category: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
          status: { type: 'string', enum: ['active', 'discontinued'] },
          hasFreeTier: { type: 'boolean' },
        },
      },
      Catalog: {
        type: 'object',
        properties: {
          version: { type: 'string' },
          generatedAt: { type: 'string', format: 'date-time' },
          name: { type: 'string' },
          homepage: { type: 'string' },
          repository: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
          items: { type: 'array', items: { $ref: '#/components/schemas/CatalogItem' } },
        },
      },
    },
  },
};

fs.writeFileSync(
  path.join(apiDir, 'openapi.json'),
  `${JSON.stringify(openapi, null, 2)}\n`,
);

console.log(
  `Generated catalog v1.1 with ${catalog.length} resources, ${allTags.length} tags, filtered endpoints, and OpenAPI.`,
);
