#!/usr/bin/env python3
"""Pilot generator: print catalog entries and write a machine-readable JSON.

Usage:
  python3 scripts/generate-from-catalog.py
  python3 scripts/generate-from-catalog.py --section "Deliverability & Testing Tools"
"""
import argparse
import json
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    print("pip install pyyaml", file=sys.stderr)
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "data" / "catalog.yml"
JSON_OUT = ROOT / "data" / "catalog.json"

SECTION_TO_DOCS = {
    "Newsletter Platforms": "website/docs/tools/newsletter-platforms.md",
    "Self-Hosted ESPs": "website/docs/tools/self-hosted-esp.md",
    "Email Builders & Templates": "website/docs/tools/email-builders.md",
    "Deliverability & Testing Tools": "website/docs/tools/deliverability-tools.md",
    "Growth & Automation Tools": "website/docs/tools/growth-automation-tools.md",
    "Email Service Providers": "website/docs/tools/email-service-providers.md",
    "Email Marketing For eCommerce": "website/docs/tools/ecommerce.md",
    "Automation Email Marketing platform": "website/docs/tools/automation-platforms.md",
    "Tools for effective work with emails": "website/docs/tools/email-work-tools.md",
    "HTML Email Templates": "website/docs/development/html-email-templates.md",
    "Open source tools": "website/docs/tools/open-source-tools.md",
}

def load_entries(section=None):
    data = yaml.safe_load(CATALOG.read_text()) or {}
    entries = data.get("entries") or []
    if section:
        entries = [e for e in entries if e.get("section") == section]
    return entries

def format_line(e):
    name = e["name"]
    url = e["url"]
    desc = e.get("description", "").rstrip(".")
    disc = e.get("disclosure")
    line = f"- [{name}]({url}) — {desc}."
    if disc:
        line += f" ({disc})"
    return line

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--section", help="Filter by section")
    ap.add_argument("--print-only", action="store_true", help="Do not write JSON")
    args = ap.parse_args()

    entries = load_entries(args.section)

    for e in entries:
        section = e.get("section", "?")
        docs = SECTION_TO_DOCS.get(section, "(unknown — check AGENTS.md map)")
        print(f"# {section} → {docs}")
        print(format_line(e))
        print()

    if not args.print_only:
        payload = {
            "version": "1.0.0",
            "source": "data/catalog.yml",
            "note": "Pilot structured catalog. Prefer adding new tools here; copy the printed line into README + docs until full generation lands.",
            "entries": entries,
        }
        JSON_OUT.write_text(json.dumps(payload, indent=2) + "\n")
        print(f"Wrote {JSON_OUT.relative_to(ROOT)} ({len(entries)} entries)", file=sys.stderr)

if __name__ == "__main__":
    main()
