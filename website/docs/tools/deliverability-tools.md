---
title: "Deliverability & Testing Tools"
description: "Email delivery, warm-up, and testing tools that help messages reach the inbox."
keywords:
  - email deliverability tools
  - email testing
  - email warm-up
  - mailtrap
  - sparkpost
sidebar_label: "Deliverability & Testing"
sidebar_position: 5
image: img/docusaurus-social-card.jpg
hide_title: false
hide_table_of_contents: false
toc_min_heading_level: 2
toc_max_heading_level: 3
draft: false
unlisted: false
category: tools
topics:
  - deliverability
  - testing
  - infrastructure
  - tools
audience:
  - marketers
  - founders
seo:
  title: "Deliverability & Testing Tools | Awesome Email Marketing"
  description: "Email delivery, warm-up, and testing tools that help messages reach the inbox."
  robots: index,follow
  canonical_path: "/docs/tools/deliverability-tools"
  og_type: article
  twitter_card: summary_large_image
---
# Deliverability & Testing Tools

Email delivery, warm-up, and testing tools that help messages reach the inbox.

Browse with tags on [Explore](/explore).

## List cleaning & verification

- [Bulk Email Verifier](https://apify.com/wintersworks/bulk-email-verifier-dns) - Clean a list before sending: syntax, MX lookup, disposable/role/typo flags and a 0-100 score, DNS only (no SMTP pings). $0.70 per 1,000 emails.
- [Email Verifier & Validator](https://apify.com/pennydata/bulk-email-validator-no-smtp) - Bulk list check: syntax, DNS/MX, disposable, role and free-provider flags; no SMTP probing. Pay per event on Apify: $0.0008 per email ($0.80 per 1,000).
- [Email List Cleaner](https://apify.com/tidytools/bulk-email-validator) - Bulk list cleaning before a send: syntax, MX, disposable, role and free-provider checks with typo suggestions; no SMTP probing. Pay per use ($0.50 per 1,000 addresses).
- [Bulk Email & Domain MX Verifier](https://apify.com/0xnut6/apify-email-mx-verifier) - Bulk email and domain check before a send: syntax, MX, SPF and DMARC, disposable, role-address and typo flags, DNS only (no SMTP probing). Pay per event, $0.50 per 1,000 emails. MIT n8n templates: [apify-n8n-templates](https://github.com/kentsmallt/apify-n8n-templates). Built by the submitter.
- [Bulk Email Validator](https://apify.com/rel8ble/email-validator) - Pre-send list check: syntax, MX, SPF and DMARC lookups, disposable, role-account and typo flags with a 0-100 score and reason codes; DNS only, no SMTP mailbox check. Pay per use ($0.30 per 1,000 emails), unknown results not charged. Built by the submitter.
- [Email Validator](https://apify.com/datarelay/email-validator) - Clean a list before sending: syntax, domain and MX checks, disposable, role and free-provider flags, typo fixes and a verdict per address; optional SPF/DMARC, no SMTP probing. Pay per use ($0.68 per 1,000 emails on the free Apify plan). Built by the submitter.
- [MAILALO Clean guide](https://mailalo.com/docs/clean) - Review a mailing list from CSV or TXT, get a quote for unique addresses and export classifications with reasons.
- [MailVeri](https://mailveri.com) - Bulk and real-time email verification API and MCP server: SMTP, catch-all, disposable and role detection; pay-as-you-go credits that never expire, 1,000 free.
- [BounceLayer](https://bouncelayer.com) - Email verification with an SMTP mailbox check, catch-all and disposable detection, and a plain-English reason for every result. Web app, REST API and MCP server; 300 free checks a month, unknown results not charged.
- [VerifyFlow](https://veriflowb2b.com) - Email verification for cold email teams: SMTP checks where the mail server allows them and MX, SPF and DMARC checks, sorted into SAFE, CATCH-ALL, UNKNOWN or DEAD. 500 free credits; one-time credit packs, unknown results not charged. Built by the submitter.
- [Swift Outbox Email Verifier](https://swiftoutbox.com/tools/email-verifier) - Free, no-signup check of one email address: format, domain and mail server, then a live mailbox check with no message sent; returns Valid, Risky, Invalid or Unknown with the reason. Built by the submitter.
- [ScrapingRabbit Email Verifier](https://scrapingrabbit.com/free-tools/email-verifier) - Free, no-signup check of one email address: format, MX records, disposable domain, role address and free provider. No SMTP mailbox check, so it cannot confirm that an inbox exists. Built by the submitter.
- [SeeReal](https://seereal.email) - Checks signup emails at the form, before they reach your list: throwaway temp-mail inboxes (including brand-new domains no blocklist has yet), dead domains, typos like gmial.com and AI agent inboxes. REST API and WordPress, Supabase and Better Auth plugins; free beta key with 1,000 checks. Built by the submitter.
- [Mailbite](https://mailbite.io) - Email verification with monthly plans from $19.90 for 25,000 checks and 100 free verifications every month: syntax, MX, disposable and mailbox checks, bulk CSV and an API with a signed webhook. Built by the submitter.
- [Autentify Verify](https://autentify.io/email-verifier/) - Email verification for single addresses, CSV lists up to 5,000 rows and an HTTP API: catch-all, disposable and non-existent mailbox detection, a reason and recommended action per address; inconclusive results not charged, free credits to start. Built by the submitter.
- [Scrapevia Email Typo and Format Checker](https://scrapevia.com/free-email-checker) - Free, no-signup check of a pasted email list: bad formats, typos like gmial.com with the fix, shared and temporary addresses, and duplicates. Runs in the browser, so the list is not uploaded. No mailbox check. Built by the submitter.
- [Mailcheck](https://mailcheck.moersbergerit.de/en/) - GDPR-compliant email verification web tool and REST API (hosted in Germany): syntax, MX/DNS, disposable-domain, role-address and typo checks. Free browser checks and 500 free API checks/month without a credit card. Built by the submitter.
- [SimpleVerifier](https://simpleverifier.com) - Email list verification with a live SMTP mailbox check: each address comes back valid, risky or invalid with a reason, and catch-all or unconfirmed mailboxes stay risky. Free checks to start, then monthly plans; API and MCP server on paid plans.
- [Email Validation](https://email-validation.org/) - Validate email addresses in bulk or via API/MCP, one-time packs from $22 for 10,000 credits, up to 500 free credits.
- [APIVerve](https://apiverve.com/) - Email validation and sender-authentication APIs: address validation (format, MX, disposable, role and free-provider flags), a disposable email checker, MX lookup, and SPF, DKIM, DMARC and BIMI record validators. Free plan of 200 credits a month, no card required.
- [CheckMail1](https://checkmail1.com) - Email verification API for bulk list cleaning, with disposable, role-based and catch-all detection. REST API and CSV upload; 100 free credits, pay-as-you-go from $5 per 1,000 checks.
- [LeadSets](https://www.leadsets.ai) - Unlimited B2B Contact Data for AI agents: find work emails and verify them (verified, catch-all, unknown, invalid) over REST or MCP. Free 1,000 records, no card.

- [csv-import-preflight](https://github.com/binbin7418-dotcom/csv-import-preflight) - Free, no-signup browser-local preflight and zero-dependency CLI that checks a CSV for duplicate and conflicting emails before HubSpot import. Built by the submitter.
- [disposable-email-mx](https://github.com/mailvetted/disposable-email-mx) - Open list of the MX servers used by disposable email services, to catch new throwaway domains that domain blocklists miss; updated daily, CC BY 4.0. Built by the submitter.

## Auth, DNS & monitoring

- [AuthFix](https://authfix.app) - Free, no-signup checker for a domain's SPF, DKIM, DMARC and MX records, with a 0-100 score and plain-English findings, plus a free public JSON API and remote MCP server ([developers](https://authfix.app/developers)). Freemium: optional paid Fix Kit ($59 once) and Watch monitoring ($15/month). Built by the submitter.
- [Broadcast DMARC Testing Tool](https://sendbroadcast.net/tools/free-dmarc-testing-tool) - Free, no-signup check of a domain's SPF, DKIM and DMARC in one lookup, with plain-English fixes. Built by the submitter.
- [BuyerNova Free Email Deliverability Tools](https://buyernova.com/tools) - Free, no-signup browser tools for checking domain MX, SPF, DKIM and DMARC records, generating SPF/DMARC TXT records, and reviewing B2B email copy before sending. Built by the submitter.
- [Canny Pigeons](https://cannypigeons.com) - DMARC monitoring that walks you to p=reject: DNS drift alerts, IP threat intel, and free first domain with hosted DMARC.
- [Dmarcor](https://dmarcor.com) - DMARC, SPF, and DKIM monitoring with change alerts and aggregate report dashboards. Paid, from $19/month, 30-day free trial. Built by the submitter.
- [DMARCPulse](https://getdmarcpulse.com) - Instant no-signup DMARC, SPF, DKIM, MTA-STS, and BIMI DNS compliance checker with Google/Yahoo/Microsoft bulk-sender readiness scoring, MIT CLI/MCP server, and continuous monitoring from $49/mo. Built by the submitter.
- [DMARC-Check](https://dmarc.moersbergerit.de/) - Free, no-signup browser checker for a domain's SPF (with recursive 10-lookup check), DKIM and DMARC DNS records with plain-language fix recommendations (UI in German, EU/German hosting). Built by the submitter.
- [DMARC Record Generator](https://bestlatestapps.com/tools/dmarc-record-generator/) - Builds a DMARC TXT record for the _dmarc host from a policy and a report address, then checks the DMARC record the domain publishes today through public DNS. Free, no sign-up; built by the submitter, and the site shows ads.
- [Domain Audit Free](https://domain-audit-free.timotheebusch.workers.dev/email-deliverability-checker) - Free no-signup DNS email deliverability checker (MX, SPF, DKIM, DMARC) with a 0-100 score, copy-paste DNS fixes, and shareable audit links. Built by the submitter.
- [SignalForge Email Deliverability Checker](https://signalforgeapps.com/tools/email-deliverability-checker/) - Free, no-signup SPF, DKIM, DMARC, and MX record checker with a 0-100 deliverability score. Built by the submitter.
- - [Email Forgery Check](https://stephen-psaradellis.github.io/demos/email-forgery-check.html) - Free, no-signup check of whether anyone can send mail as your domain: reads SPF, DMARC, common DKIM selectors and MX from public DNS in your browser and explains each gap in plain words. MIT, open source. ([source](https://github.com/Stephen-Psaradellis/email-forgery-check))
- [SPF, DKIM and DMARC alignment lesson](https://artigram.cafeboon.com/p/wpjtfzc) - Free, no-signup explorable lesson: flip the envelope sender, the DKIM signing domain and the alignment mode, guess six cases and break the SPF 10-lookup limit. Runs in the browser. Posted on ArtiGram, which I built.
- [Grade Your Mail](https://gradeyourmail.com/) - Free check that reads a domain's public email records (SPF, DKIM, DMARC), grades them from A to F and explains each problem in plain words. Free check; $99 one-time guided repair for grade C or lower. Built by the submitter.
- [Inboxproof](https://inboxproof-phi.vercel.app/) - Free, no-signup email deliverability audit: SPF, DKIM, DMARC, TLS and IP reputation in ~30s, with a spam-risk score.
- [Mail Toolbelt](https://mailtoolbelt.com) - Free, no-signup checks that run in the browser: SPF, DKIM, DMARC, BIMI, MTA-STS and TLS-RPT records with a grade and fixes, plus an HTML email validator, a BIMI SVG logo validator and an MJML editor. Built by the submitter.
- [oneclick-check](https://github.com/dimonch-byte/oneclick-check) - Free, offline check of one sent message's raw headers for RFC 8058 one-click unsubscribe (Gmail/Yahoo bulk sender rule): https List-Unsubscribe, List-Unsubscribe-Post, and DKIM h= coverage. Stdlib Python, MIT.
- [ClearMyInbox List-Unsubscribe Checker](https://www.clearmyinbox.ai/tools/list-unsubscribe-checker) - Free, no-signup check of one message's raw headers for RFC 8058 one-click unsubscribe (Gmail/Yahoo bulk sender rule): https and mailto targets, List-Unsubscribe-Post, and DKIM presence. Runs in the browser; nothing is uploaded. Built by the submitter.
- [Pharos Email free tools](https://pharos.email/tools) - Free, no-signup SPF lookup counter (limit of 10), DMARC checker, one-pass domain health check (SPF, DKIM, DMARC, BIMI, MX, reverse DNS) and an SMTP bounce code reference.
- [Pidgely SPF, DKIM and DMARC checker](https://pidgely.com/tools/spf-dkim-dmarc-checker/) - Free, no-signup check of a domain's SPF, DKIM (common selectors) and DMARC records with plain-words fixes. Runs public DNS queries from your browser; the domain is not sent to a server.
- [AgencyX SPF, DKIM & DMARC Checker](https://agencyx.dev/tools/email-authentication-checker) - Free, no-signup check of a domain's MX, SPF (one record, 10-lookup limit), DKIM (20 common selectors) and DMARC policy, with a 0-100 score, plain-English fixes and a report link to share. Lookups run on our server. Built by the submitter.
- [Postmaster of Puppets](https://postmasterofpuppets.com/) - Free, no-signup check of a domain's MX, SPF, DKIM and DMARC records that says whether anyone can send email as it, with the records that fix it. Runs in the browser; MIT, open source ([source](https://github.com/randyesperben/postmaster-of-puppets)). Built by the submitter.
- [SolidPing](https://www.solidping.io) - Uptime monitoring with DNSBL blocklist checks (Spamhaus, SpamCop and others), SMTP, IMAP and POP3 checks, and a passive inbox check that alerts when a periodic email stops arriving. Open source (AGPL-3.0), self-hosted or hosted with a free tier.
- [Gmail & Yahoo Sender Requirements Checker](https://www.inboxwisetools.com/tools/email-sender-requirements-checker/) - Free, no-signup checklist of the Gmail and Yahoo bulk-sender rules (SPF, DKIM, DMARC alignment, one-click unsubscribe, 0.1%/0.3% spam-rate lines), based on their official pages. Runs in the browser; no DNS lookups.
- [ZoneBI](https://zonebi.com/en/) - Monitors SPF, DKIM, DMARC, Spamhaus blocklists, DNS and SSL certificates for your domains, and explains what to fix. Free plan for 3 domains. Built by the submitter.
- [PlicSigur](https://plicsigur.ro/en/) - Free, no-signup sender authentication check (UI in Romanian): SPF with recursive lookup count, DKIM, DMARC per RFC 9989, MTA-STS, TLS-RPT, BIMI and DNSSEC, with Gmail/Outlook bulk-sender verdicts and copy-paste DNS fixes; runs in the browser, nothing stored.
- [InboxShield SPF Flattener & Audit](https://inbox-checker.appwrite.network/spf-flattener) - Free, no-signup SPF 10-lookup flattener and live SPF, DMARC, MX and MTA-STS deliverability audit with copy-paste BIND output; open-source CLI available and optional offline Pro toolkit. Built by the submitter.
- [MyIPScan Email Header Analyzer](https://myipscan.net/tools/email-header-analyzer) - Paste raw email headers to trace the delivery path, extract originating IPs and review SPF, DKIM and DMARC results; runs in the browser, no signup.
- [BestIPHider Email Header Analyzer](https://bestiphider.com/email-header-analyzer/) - Paste raw email headers to see the Received hops in order with delays and IP addresses, plus any SPF, DKIM and DMARC results the receiver recorded; parsed in the browser, free, no signup. Built by the submitter.
- [12happy MX Lookup](https://www.12hpy.com/tools/mx-lookup) - Free, no-signup lookup of a domain's MX records and their priority, from its own nameservers and from Google, Cloudflare and Quad9 in three locations. Built by the submitter.
- [Zestify DMARC & SPF Record Generator](https://zestify7.online/dmarc-spf-record-generator/) - Free, no-signup browser generator for DMARC and SPF DNS TXT records with a live RFC 7208 10-lookup counter and 255-character check. Built by the submitter.
- [secu.tools Mail Auth](https://secu.tools/mail) - Free, no-signup SPF lookup counter (10-lookup limit & cycle detection), DMARC/DKIM/MTA-STS/BIMI analyzer, and live test inbox. Built by the submitter.
- [Outbound Index Deliverability Checker](https://www.theoutboundindex.com/guides/email-deliverability-checker) - Free, no-signup browser DNS workbench checking recursive SPF lookups (RFC 7208), 12+ DKIM selectors, DMARC alignment, BIMI, and 2026 Google/Yahoo/Microsoft bulk-sender compliance via Cloudflare DoH. Built by the submitter.

## Testing, warmup & delivery

- [Broadcast Email Deliverability Test](https://sendbroadcast.net/tools/free-email-deliverability-test) - Free, no-signup test: send an email to your own inbox, paste the original message and get a score out of 10 for authentication as received, DNS, unsubscribe headers and content. Built by the submitter.
- [Broadcast Email Spam Checker](https://sendbroadcast.net/tools/free-email-spam-checker) - Free, no-signup spam score for a pasted email that checks the subject, copy and formatting against spam triggers. Built by the submitter.
- [Broadcast Preview Text Generator](https://sendbroadcast.net/tools/free-preview-text-generator) - Free, no-signup tool to write preheader text and preview it with the subject in Gmail, Apple Mail, Outlook and Yahoo. Built by the submitter.
- [Broadcast Subject Line Analyzer](https://sendbroadcast.net/tools/free-subject-line-analyzer) - Free, no-signup score for subject length, word choice, sentiment and spam triggers, with mobile and desktop previews. Built by the submitter.
- [Email Campaign Preflight](https://github.com/Kndll33/email-campaign-preflight-demo) - Offline HTML campaign QA with machine-readable JSON and client-readable Markdown reports.
- [Email Subject Line Tester](https://alltoolsverse.com/tools/email-subject-line-tester/) - Analyzes subject-line length, spam triggers, capitalization, punctuation, and mobile and desktop inbox previews.
- [Emailens](https://emailens.dev) - Lints HTML email against 21 clients (Outlook Classic, Gmail, Apple Mail and more) with per-client CSS support, dark mode simulation and copy-paste fixes. Free tier, plus a CLI, GitHub Action and MCP server.
- [Luminoxia Cold Email Spam Checker](https://luminoxia.com/tools/cold-email-spam-checker/) - Free, no-signup check of email copy: highlights trigger words and checks links, images, capitals, length, the subject line, merge tags and the opt-out line. The checks run in the browser; there is no inbox-placement score. Built by the submitter.
- [Zestify Cold Email Spam Checker](https://zestify7.online/cold-email-spam-checker/) - Free, no-signup client-side grader that checks cold email subjects and body copy against 165+ spam triggers, link counts, and readability. Built by the submitter.
- [MailForge Gmail 102KB Checker](https://mailforge-bjv.pages.dev/gmail-102kb-clipping-checker) - Client-side HTML email byte meter for Gmail's 102 KB clipping limit, with Outlook Flexbox/Grid checks and dark-mode preview. Free browser tools, paid template pack. Built by the submitter.
- [Mailtrap](https://mailtrap.io) - Email API and SMTP for transactional and bulk email, with dedicated IPs, automated IP warm-up and reputation alerts, plus Email Sandbox to test emails before they reach real recipients.
- [MailPreflight](https://dijkstralabsact.github.io/mailpreflight/) - Free, no-signup client-side HTML email preflight studio and local MCP server. Runs 117 MIT caniemail rules across Outlook Windows, Gmail, Apple Mail, and Yahoo, pinpoints the exact UTF-8 Gmail 102KB clip line, generates Outlook VML buttons, simulates 3 dark-mode engines, and minifies HTML while preserving MSO conditional blocks. Open source (MIT), 0 bytes uploaded. Built by the submitter.
- [Mailwarm](https://mailwarm.com) - Don't land in spam anymore
- [Sendgrid](https://sendgrid.com) - Email delivery service
- [Sparkpost](https://sparkpost.com) - is the world’s first and only predictive email intelligence platform
- [Warmerly](https://warmerly.com) - Email warmup for Google, Microsoft and SMTP mailboxes plus cold email campaigns, with SPF/DKIM/DMARC monitoring, blocklist checks and inbox placement tests. Free plan.

- [dmarcian](https://dmarcian.com/) - DMARC implementation and monitoring platform.
- [DMARCmetric](https://dmarcmetric.com) - DMARC monitoring: turns aggregate reports into named senders, SPF/DKIM alignment per source and plain-English summaries, with email alerts. Free plan for 1 domain (10,000 messages a month, no card). Built by the submitter.
- [EasyDMARC](https://easydmarc.com/) - DMARC monitoring and email authentication management.
- [Email on Acid](https://www.emailonacid.com/) - Email previews, accessibility checks, and deliverability testing.
- [GlockApps](https://glockapps.com/) - Inbox placement and deliverability testing for campaigns.
- [Litmus](https://www.litmus.com/) - Email testing, preview, and analytics across clients and devices.
- [Mail-tester](https://www.mail-tester.com/) - Score a test email for spam issues before you send.
- [NewsletterSoft Spam Test](https://www.newslettersoft.com/herramientas/test-de-spam/) - Send a campaign to a single-use address and get its SpamAssassin and rspamd scores plus SPF, DKIM, DMARC, BIMI, DNS, blocklist, content and header checks, with a 0-100 score and what to fix first. Free, no-signup, 2 tests/day (UI and report in Spanish). Built by the submitter.
- [Sending Limits](https://sendinglimits.com/) - Free, no-signup reference of the sending limits of mailbox providers, email APIs and cold email tools (per day, hour and message), each with a link to and a quote from the provider's own page, plus a calculator of mailboxes and domains for a daily volume. Built by the submitter.
- [SPF, DKIM & DMARC Checker](https://qordjr2037-ctrl.github.io/b2b-free-tools/spf-dkim-dmarc-checker/) - Free, no-signup browser checker that recursively counts nested SPF DNS lookups against the RFC 7208 10-lookup limit, checks DKIM selectors and DMARC policy, and includes lookup-cost tables for 15 email providers. Built by the submitter.
- [Validity](https://www.validity.com/) - Email deliverability and data quality tools.

- [InboxAlly](https://inboxally.com) - Inbox placement testing and seed list monitoring.
- [Warmup Inbox](https://warmupinbox.com) - Automated email warm-up service for improving sender reputation.
- [Mailwarm](https://mailwarm.com) - Email warm-up and deliverability tool.
- [Folderly](https://folderly.com) - Deliverability monitoring and inbox placement insights.
- [MxToolbox](https://mxtoolbox.com) - DNS, blacklist, and email diagnostics tools.
- [smtp-bounce-codes](https://github.com/mailvetted/smtp-bounce-codes) - Open dataset that maps real Gmail, Microsoft 365 and Yahoo bounce messages to SMTP codes, with hard/soft and what to do; JSON, updated daily, CC BY 4.0. Built by the submitter.

## Related

- [Best Tools](./best-tools)
- [Filter deliverability on Explore](/explore?tag=deliverability)
