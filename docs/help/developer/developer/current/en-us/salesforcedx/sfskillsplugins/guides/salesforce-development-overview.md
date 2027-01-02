---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3168b4026961a97d7fe50e76019d84d1ae4042f46209becfaa0fca2e3e17bbd5
title: Overview of the Salesforce Development Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfskillsplugins/guides/salesforce-development-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e682d5d9c0b706e2821e02a628f4459890f2a9007caa1ba5e37d246c077f9e10
products:
  - Salesforce Platform
---
# Overview of the Salesforce Development Plugin

The Salesforce Development plugin provides Salesforce platform development guidance and workflows for agents. It bundles AI Skills, Model Context Protocol (MCP) servers, agents, hooks, commands, and other tools for building on the Salesforce Platform.

Plugin support for Codex is Beta. Claude Code and Codex use shared Salesforce workflows with client-specific installation and commands. In Salesforce DX projects, Codex receives instructions to use matching Salesforce skills first, then Salesforce CLI, then direct APIs when needed. The plugin uses your Salesforce DX project, selected org, [AI Skills](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.md), Salesforce CLI, and configured MCP tools to inspect, build, test, and deploy. You review proposed changes before applying them.

## Plugin Availability and Updates

Claude Code and Codex support client-specific commands, hooks, and MCP configuration. Follow the [installation instructions](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.md) for your coding agent. Check the [plugin changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/CHANGELOG.md) and installed version for release availability. The official Claude Plugin Marketplace updates separately from the Salesforce marketplace.

Specialized companion plugins add capabilities beyond the core plugin. For example, [Service Omni-Channel](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/service-omni/README.md) provides routing and agent-capacity workflows, and [Education Cloud](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/education-cloud/README.md) provides academic-calendar and student-recruitment workflows.

Use the [Salesforce marketplace manifest](https://github.com/forcedotcom/sf-skills/blob/main/.claude-plugin/marketplace.json) to find available plugins. [Discover a matching plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development.md#get-proactive-plugin-recommendations), review its requirements, and approve installation before using its skills. For a guided build, see [Try a Guided Test Drive](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development.md#try-a-guided-test-drive).

## What You Can Build

Use the plugin to:

- Generate Apex, tests, Flow, and Salesforce metadata.
- Inspect org data and verify schema before building queries.
- Find specialized plugins for tasks such as React development or code quality.
- Review and deploy changes to a selected development org.

Some guided workflows require additional Salesforce products, licenses, org configuration, or specialized plugins. These workflow-specific requirements are separate from core plugin setup and are documented with the applicable workflow.

Before you install the plugin, [review its usage telemetry and privacy behavior](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/usage-telemetry-privacy.md).

Start by [installing the plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.md), then [set up your project and org](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/set-up-salesforce-project-org.md) and [try a workflow](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development.md). For tool configuration, telemetry, and feedback, see [Reference](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-reference.md).

## See Also

- [Salesforce Development plugin on the Claude Plugin Marketplace](https://claude.com/plugins/salesforce-development)
- [Salesforce Development plugin source](https://github.com/forcedotcom/sf-skills/tree/main/plugins/builder/salesforce-development)
- [Claude Code documentation](https://docs.claude.com/en/docs/claude-code/quickstart)
- [Headless Development with Skills and a Claude Code Plugin](https://developer.salesforce.com/blogs/2026/08/headless-development-with-skills-and-a-claude-code-plugin)
- [Salesforce Development plugin changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/CHANGELOG.md)
