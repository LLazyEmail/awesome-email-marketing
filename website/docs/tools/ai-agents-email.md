---
title: "AI Agents for Email Marketing"
description: "AI agents, agent-native email infrastructure, MCP servers, and tools that let AI systems send, receive, and manage email."
keywords:
  - AI agents
  - email agents
  - MCP email
  - agent email infrastructure
  - Resend MCP
sidebar_label: "AI Agents for Email"
sidebar_position: 24
image: img/docusaurus-social-card.jpg
hide_title: false
hide_table_of_contents: false
toc_min_heading_level: 2
toc_max_heading_level: 3
draft: false
unlisted: false
category: tools
topics:
  - ai
  - agents
  - mcp
  - tools
audience:
  - developers
  - founders
  - marketers
seo:
  title: "AI Agents for Email Marketing | Awesome Email Marketing"
  description: "AI agents, agent-native email infrastructure, MCP servers, and tools that let AI systems send, receive, and manage email."
  robots: index,follow
  canonical_path: "/docs/tools/ai-agents-email"
  og_type: article
  twitter_card: summary_large_image
---

# AI Agents for Email Marketing

Tools, infrastructure, and MCP servers that let AI agents send, receive, manage inboxes, run campaigns, or assist with email marketing workflows.

Related: [AI Email Tools](./ai-email-tools), [Transactional Email APIs](./transactional-email-apis), [Open Source Tools](./open-source-tools).

## Agent-native email infrastructure

- [e2a](https://github.com/tokencanopy/e2a) - Open-source (Apache-2.0) email API for applications and AI agents. Gives agents their own two-way inboxes with inbound SMTP, webhooks, MCP support, and optional approval holds.
- [AgentMail](https://github.com/uriva/agentmail) - Open-source (MIT) email infrastructure for AI agents. Real mailboxes (@theagentmail.net or custom domains), REST API, webhooks, AI spam guard; self-hostable on Cloudflare Workers.
- [OpenSend](https://github.com/reshashi/opensend) - Open-source email infrastructure for AI agents (SendGrid alternative) with native MCP support, token-efficient API, and free self-hosting.
- [AgenticEmail](https://github.com/AgenticEmail) - Email infrastructure for AI agents: programmatic inboxes, REST API, webhooks, real-time events, and MCP server. TypeScript and Python SDKs.
- [send0](https://send0.dev) - Email infrastructure for AI agents. One API call creates a real inbox; receives mail, replies in-thread, webhooks; open-source and self-hostable.

## MCP servers & agent integrations

- [Resend MCP](https://resend.com/mcp) - Official MCP server for Resend (hosted or local). Send, list, manage emails, contacts, and inboxes from Claude, Cursor, and other MCP clients.
- [Email Love MCP & Skills](https://emaillove.com/ai) - Skills and MCP for AI agents to build emails, write ESP personalization, plan campaigns, and research real emails. Open-source skills.

## AI agents & automation platforms

- [Loopmark Agent](https://github.com/loopmark-opensource/loopmark-agent) - Open-source (MIT) LangGraph AI marketing agent. Drafts email campaigns, sequences, audience research, and more. Bring your own LLM key.
- [OpenExplee](https://github.com/vikasvardhanv/openexplee) - Open-source, self-hosted AI-driven B2B lead discovery, verification, personalization, and multi-inbox cold outreach.
- [Emareach](https://github.com/ritik-prog/emareach) - Open-source AI email marketing / cold outreach platform with campaigns, warm-up, deliverability, and self-hosting.

This list is a starting point and will grow. Many cold-email platforms (Instantly, Lemlist, Smartlead, etc.) also offer MCP servers for agent use.

Browse related tags on [Explore](/explore).
