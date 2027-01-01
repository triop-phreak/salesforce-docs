---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85ee767499e7a0b8907a340e1fa6753fd8b963598132668a2c83baa3396c215
title: Expand the Salesforce Development Plugin with Specialized Capabilities and Guided Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_cc_plugin_disclosure.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_cc_plugin_disclosure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1b522e995b92dcd2b51a6bdcf32645e077b71ab5be280d0e3cd6cc2fd50c63
description: Bring capabilities into Salesforce Development when your project requires features beyond the core plugin. Open a project and describe your task. Guided workflows combine AI Skills, Salesforce CLI, hosted Model Context Protocol (MCP) servers, agents, hooks, and commands to help you build, test, and deploy. You approve each recommended plugin installation and review the proposed changes before applying them.
products:
  - Cross Cloud
release: "264"
---
# Expand the Salesforce Development Plugin with Specialized Capabilities and Guided Workflows

Bring capabilities into Salesforce Development when your project requires features beyond the core plugin. Open a project and describe your task. Guided workflows combine AI Skills, Salesforce CLI, hosted Model Context Protocol (MCP) servers, agents, hooks, and commands to help you build, test, and deploy. You approve each recommended plugin installation and review the proposed changes before applying them.

**Where:** This change applies to the Salesforce Development plugin for Claude Code on the command line and in Claude Code integrations that can access your Salesforce DX project. Install the plugin from [Anthropic's official Claude Plugin Marketplace](https://claude.com/plugins/salesforce-development). The Salesforce Development plugin isn't currently available for Codex.

**Who:** Salesforce Developers. Direct access to the plugin requires Salesforce Foundations or an Agentforce license. Salesforce classifies plugin calls made through a coding agent as Builder usage and applies a billing exception.

**How:** Open a Salesforce DX project and describe your task. The Salesforce Development plugin uses project and prompt context to recommend a specialized plugin when the task requires capabilities beyond the core plugin. Review the plugin source and capabilities. Then approve the installation. Run `/reload-plugins` and enter continue to resume your task. To search for plugins directly, run `/salesforce-development:discover plugins SEARCH_TEXT`.

As you use guided workflows, review proposed file changes, metadata operations, and deployment targets before you approve them. For installation and usage details, see [Install the Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development) and [Build, Test, and Deploy with the Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development).

For version-by-version changes, see the [Salesforce Development plugin changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/CHANGELOG.md).