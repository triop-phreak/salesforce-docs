---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04678d25d6314c9b535c722325732f2be984d942de3a60ca9a1d1d899bd64c06
title: B2C Commerce Agent Skills
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/b2c-developer-tooling-agent-skills.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-developer-tooling-agent-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f82c719ea997affe594cbaf3cc4cc5854fcb5ef611bdbd85b060de5c13b83ed4
products:
  - B2C Commerce
---
# B2C Commerce Agent Skills

Empower your AI assistant with B2C Commerce knowledge and practical workflows. Agent Skills in the [Agentic B2C Developer Toolkit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-developer-tooling.md) cover storefront development, CLI operations, and incident investigation for administrators and operators.

## Skill Collections

| Collection | What it helps your assistant do |
| --- | --- |
| `b2c` | Build controllers, ISML templates, forms, services, Custom APIs, Page Designer components, and custom job steps. |
| `b2c-cli` | Use the B2C CLI for deployments, jobs, site archives, sandboxes, SLAS, eCDN, Managed Runtime, and logs. |
| `storefront-next` | Build Storefront Next routes and components, work with Page Designer, and deploy storefronts. |
| `b2c-ops` | Investigate incidents and failed orders, gather evidence, and prepare an actionable handoff. |

## Use Skills with the B2C MCP

For an assistant that can both provide guidance and work with your B2C Commerce environment, [install the B2C MCP](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-developer-tooling.md#connect-your-ai-assistant). It includes these collections and makes their guidance available through MCP tools. No need to separately install the skills plugins.

You can also install collections as native skills in your assistant, alongside the MCP or on their own. This is useful when you want development guidance without a server connection, or prefer to use the CLI for operations.

## Install Skills Separately

Install the collections you need through your assistant's plugin support. For example, in Claude Code:

```bash
claude plugin marketplace add SalesforceCommerceCloud/b2c-developer-tooling
claude plugin install b2c@b2c-developer-tooling --scope project
claude plugin install b2c-cli@b2c-developer-tooling --scope project
# Optional: install storefront-next or b2c-ops from the same marketplace.
```

The plugins use the open [Agent Plugins](https://agent-plugins.org/) standard; individual skills follow the [Agent Skills](https://agentskills.io/) format. See [Agent Skills installation](https://salesforcecommercecloud.github.io/b2c-developer-tooling/guide/agent-skills.html) for Codex, VS Code, other assistants, and manual installation. If your assistant uses CLI commands, it also needs access to the [B2C CLI and configuration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-developer-tooling.md#run-the-b2c-cli).

**note:** Manually installed skills don't auto-update. Refresh your local copies to receive new guidance, or use your assistant's plugin update mechanism.

## Try a Task

Describe the outcome you want and identify the project or instance to use:

> Help me create a Custom API for loyalty information and check its registration on my sandbox.

> Add logging to my checkout controller using B2C Commerce conventions.

> Investigate failed orders from the last hour. Gather evidence and recommend next steps before making changes.

Skills guide your assistant's work. They don't grant access to an instance. The tools your assistant uses still require the appropriate credentials and permissions. See [Configuration and Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-developer-tooling.md#configuration-and-authentication).
