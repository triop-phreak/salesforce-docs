---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c02cea2d98db2bc36b09c14d6415e8898e6fa9e718ad5ace67bdf76e15613ef8
title: Install the Salesforce Development Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfskillsplugins/guides/install-salesforce-development.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf91c6338ac3c0425e9ca83ddeab66567e7c6a2186501b54eff69d0e69a1816a
products:
  - Salesforce Platform
---
# Install the Salesforce Development Plugin

Install the Salesforce Development plugin, then connect a Salesforce DX project and development org.

Use Salesforce Development with Claude Code or Codex. Plugin support for Codex is Beta. The official Claude Plugin Marketplace can list an older plugin version than the Salesforce marketplace. Check your installed version against the [public changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/CHANGELOG.md) before you use a new capability.

Before you install the plugin, [review usage telemetry and privacy](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/usage-telemetry-privacy.md). Telemetry is enabled by default. The reference explains what telemetry collects and how to opt out.

## Prerequisites

Install an AI coding client and the required tools:

- Claude Code 2.1.222 or later, or Codex CLI 0.145.0 or later with plugin support
- A Node.js long-term support (LTS) release
- [Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm)
- Python 3.8 or later

You can install the Salesforce Development plugin without a connected Salesforce org, Salesforce Foundations, or an Agentforce license. To use workflows that access an org, connect and authenticate to that org. Individual workflows and MCP services can require additional Salesforce products, licenses, permissions, or activation. See [Set Up a Salesforce DX Project and Development Org](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/set-up-salesforce-project-org.md) and [MCP Servers and Project Context](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-mcp-servers.md).

Plugin installation and service usage have separate requirements. For billing and credit consumption, review the applicable terms for the Salesforce services and coding client you use.

## Install in Claude Code

1. Review the [Salesforce Development plugin listing](https://claude.com/plugins/salesforce-development) in the official Claude Plugin Marketplace and the [Salesforce Development plugin README](https://github.com/forcedotcom/sf-skills/tree/main/plugins/builder/salesforce-development#whats-included) for the current skills, commands, and component inventory.
2. From a terminal, install the plugin:

   ```bash
   claude plugin install salesforce-development@claude-plugins-official
   ```

3. Start a Claude Code session and run `/plugin` to verify that the plugin is installed and check its version.

To install the release published by Salesforce, use the Salesforce marketplace. In Claude Code, run:

```text
/plugin marketplace add forcedotcom/sf-skills
/plugin install salesforce-development@salesforce
```

Use one enabled copy of Salesforce Development at a time. If you switch marketplaces, disable the previous copy in `/plugin`, then run `/reload-plugins`.

The terminal capture shows an existing Salesforce marketplace installation being verified.

![Claude Code confirms that Salesforce Development from the Salesforce marketplace is installed locally.](https://developer.salesforce.com/docs/media/sfskillsplugins/claude-install.png)

## Install in Codex

Add the public Salesforce marketplace and install Salesforce Development from your terminal.

1. Add the marketplace:

   ```bash
   codex plugin marketplace add forcedotcom/sf-skills
   ```

2. Install the plugin:

   ```bash
   codex plugin add salesforce-development@salesforce
   ```

3. Start a new Codex session. Review and trust the plugin's hooks with `/hooks` before using its workflows.

The Codex hook adapter requires a POSIX host with Bash and Python 3.8 or later. Codex converts the plugin's commands into skills during installation. Ask for a workflow in plain language, such as "run the Salesforce Development status workflow," or choose it from the `$` skill list. Install or update the plugin with Codex 0.145.0 or later to get these command skills, then start a new session after installation or settings changes.

The terminal capture shows an example installation. Your installed version can differ; check it against the plugin changelog.

![Codex confirms that the Salesforce Development plugin is installed.](https://developer.salesforce.com/docs/media/sfskillsplugins/codex-install.png)

## Update, Disable, or Remove in Codex

To refresh the installed plugin files, repeat the installation command:

```bash
codex plugin add salesforce-development@salesforce --json
```

To disable the plugin, set `plugins."salesforce-development@salesforce".enabled` to `false` in your Codex configuration. Set it to `true` to enable the plugin again.

To uninstall the plugin, run:

```bash
codex plugin remove salesforce-development@salesforce --json
```

Start a new Codex session after these changes. After an update, review and trust the plugin hooks through `/hooks` before using its workflows.

Next, [set up a Salesforce DX project and development org](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/set-up-salesforce-project-org.md).
