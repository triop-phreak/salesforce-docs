---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ece84019752748b87e9e8753fa489e567a8194c251cb1ce56d76df1578bb1b68
title: Agentforce Plugins and Skills
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/skills-plugins/skills-plugins.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/skills-plugins.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93be1a7ca2dbc26e1339d33237544eef288e6dfc7339996543429ac87eecb587
products:
  - Agentforce
---
# Agentforce Plugins and Skills

Plugins and skills are reusable packages that extend AI coding tools (like Agentforce Vibes, Claude Code, and other coding agents) with Salesforce- and Agentforce-specific capabilities. Use them so your coding agent already knows how to build, deploy, and debug Agentforce work without you having to re-explain context every session.

## What Are Plugins and Skills?

- **Skills** are bundles of instructions, examples, and grounding content that teach an AI coding tool how to perform a specific kind of Salesforce work, such as building an Agentforce agent with Agent Script or deploying metadata to an org. Skills use tools, such as Salesforce CLI and various Salesforce APIs, under the covers. You don't have to remember the specifics of each CLI command or API call because the skills know which tools to invoke at the appropriate time.
- **Plugins** package related capabilities (skills, MCP servers, and tools) together so an AI coding tool can pick them up in one step.

## Where to Find Skills and Plugins

Salesforce-built skills and plugins live in open repos that you can browse, install, and contribute to:

- **[Salesforce Skills Library](https://github.com/forcedotcom/sf-skills)** — Skills covering broader Salesforce platform work. The skills library include skills focused on the Agentforce Development Lifecycle (ADLC) and broader Salesforce platform work. Popular ADLC skills include `agentforce-generate`, `agentforce-observe`, and `agentforce-test` for creating agent script, analyzing session trace data, and running test suites. The Salesforce Skills Library are pre-installed for Agentforce Vibes.
- **[salesforce-development Plugin on Claude Code](https://claude.com/plugins/salesforce-development)** — One-step installation of the `salesforce-development` plugin for use in Claude Code, so your coding agent can build, modify, debug, and deploy agents with Agent Script without extra setup. To install, run `claude plugin install salesforce-development@claude-plugins-official`. This plugin is equivalent to the Salesforce Skills Library that's pre-installed for Agentforce Vibes. See [Salesforce Development Plugin for Claude Code](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html).

## See Also

- [Agentic Development](https://developer.salesforce.com/docs/ai/headless/headless.md)
- [Headless Development Tools](https://developer.salesforce.com/docs/ai/headless/headless-tools.md)
- [Download Agent Script Documentation](https://developer.salesforce.com/docs/ai/agentforce/agent-script/ascript-download-documentation.md)
- [Agentforce Vibes Extension](https://developer.salesforce.com/docs/ai/vs-code-extension.md)
- [MCP Solutions](https://developer.salesforce.com/docs/ai/mcp.md)
