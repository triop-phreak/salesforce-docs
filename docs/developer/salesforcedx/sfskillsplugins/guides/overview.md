---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f957c83f232fe744190a3313200c1a836a09792077956f6f498cfa4b676ec2f0
title: Use AI Skills for Salesforce Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfskillsplugins/guides/overview.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b7ab2959bbf808bc745b46bfd361fe47eba3831cefe552bb451c0a314333c49
products:
  - Salesforce Platform
---
# Use AI Skills for Salesforce Development

An AI Skill is a reusable set of instructions and assets for a Salesforce technology, such as Lightning Web Components, Flow, or Apex. It gives an AI coding agent Salesforce context, recommended development patterns, and error-handling guidance.

Before Salesforce distributes a skill, it checks the skill for accuracy, expected results, and consistent organization.

Installed skills use progressive disclosure. For example, Claude Code first reads each skill's name and description, then loads the full instructions only when a task matches. Separately, the Salesforce Development plugin provides [proactive plugin recommendations](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development.md#get-proactive-plugin-recommendations) when your project or prompt matches a specialized capability. For the built-in and project-scoped skills workflow in Agentforce Vibes, see [Skills in Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-skills.html).

## Install AI Skills in Compatible AI Coding Clients

Choose the setup path for your AI coding client.

### Agentforce Vibes

Agentforce Vibes installs and updates AI Skills automatically. You don't need to install them separately.

### Claude Code

Install the Salesforce Development plugin from the official Claude Plugin Marketplace to get AI Skills with guided workflows and integrated tools. See [Install in Claude Code](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.md#install-in-claude-code).

### Codex

Plugin support for Codex is Beta. Install the Salesforce Development plugin through the Salesforce plugin marketplace to use shared Salesforce workflows with the Codex adapter. See [Install in Codex](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.md#install-in-codex) for the source-checkout setup and client requirements.

### Other Compatible AI Coding Clients

Install the public [AI Skills library](https://github.com/forcedotcom/sf-skills). Before you run the following command, install [Node.js](https://nodejs.org/en/download) 22.20.0 or later. The standard Node.js installer includes the `npm` package manager and its `npx` command runner.

```bash
npx skills add forcedotcom/sf-skills
```

The default standalone installation excludes four skills that depend on commands bundled with the plugin: `platform-destructive-deploy`, `platform-environment-validate`, `platform-capability-search`, and `platform-lsp-integrate`. Install the Salesforce Development plugin to use these workflows with their supporting commands. You can explicitly select one with `-s`, but selection alone does not install its plugin dependencies.

## Write Prompts for AI Skills

Use specific prompts to match an installed skill or recommend a specialized plugin. Because skills evolve rapidly, focus on the task and outcome instead of a particular skill name or path. Name the action, domain, object, and outcome. For example: "Generate a record-triggered flow for Opportunity." If you know a skill's trigger phrases, use them. Otherwise, describe the task with specific language.

## See Also

- [sf-skills repository](https://github.com/forcedotcom/sf-skills)
- [How Agent Skills Work](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#how-skills-work)
