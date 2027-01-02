---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbec00c02181cb8a12afd2b46231e3271ceb75c4fe318b991f7db84ea53b0a15
title: Agentforce Commerce Vibes Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-vibes/guides/cv-agentforce-commerce-vibes-intro.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cv-agentforce-commerce-vibes-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 202540d9db56c4347b1402878dc7906ce107f6d3b43d8c88778aafb2b46d8c6d
products:
  - B2C Commerce
---
# Agentforce Commerce Vibes Overview

Agentforce Commerce Vibes brings intelligent coding assistance directly into your development workflow. Use Commerce Vibes to develop and customize B2C storefronts, debug cartridges, manage B2C Commerce instance configuration, and automate administration tasks including managing site preferences, Business Manager configuration, and Salesforce B2C Commerce API (SCAPI) integrations. Commerce Vibes supports these storefront types: Storefront Next, SFRA, and PWA Kit.

![Welcome page appears the first time you launch Commerce Vibes](https://developer.salesforce.com/docs/media/commerce-vibes/cv-welcome3.png '{"class": "image-xl"}')

## How Does Commerce Vibes Work?

Rather than completing one file at a time, Commerce Vibes delegates multi-step Commerce tasks to an autonomous agent that understands your storefront project and connected B2C Commerce instance. It plans the work, coordinates specialized subagents across storefront layers, and iterates when things go wrong, without stopping to ask you to provide context again.

Check out this video for an overview of Agentforce Commerce Vibes.


Commerce Vibes coordinates changes that span multiple layers, for example, a new checkout feature that touches a storefront route, a SCAPI custom API endpoint, and a Business Manager preference. The changes are orchestrated as a single planned unit with a checkpoint for rollback.

The agent is aware of Commerce-specific conventions: SCAPI endpoint shapes, Open Commerce API (OCAPI) resource paths, cartridge path ordering, site preferences structure, Business Manager configuration patterns, and the template and SDK boundaries of your storefront type. It applies your team's coding standards from the saved rules automatically on every task. You still define business logic, validate that generated code meets B2C Commerce platform requirements, and decide when to accept or reject the agent's work.

## Develop and Administer B2C Storefronts

Generate and modify storefront components, controllers, routes, hooks, and templates. Commerce Vibes understands the conventions of your storefront type and keeps changes consistent with surrounding code: ISML and pipeline patterns for SFRA, React Router loaders and middleware for Storefront Next, and React components and SDK hooks for PWA Kit.

Automate common administration tasks: configure site preferences, manage cartridge paths, set up SCAPI client permissions, and stage metadata changes across environments.

## Commerce Vibes Features

Commerce Vibes includes these features.

### Chat

Use chat to get AI-assisted development help in natural language. Describe what you want to build, debug, or understand—the agent determines the best approach and works directly in your workspace. Chat supports streaming responses, multi-tab conversations, inline diff review for file changes, and automatic context management for long sessions.

### Plan Mode

For complex tasks, use Plan Mode to review and approve a structured plan before anything executes. Describe your feature, iterate on the plan in conversation, and click **Approve Plan** to start execution. No files change until you approve.

### Diff Review

Every file the agent edits is surfaced for your review with line-by-line diffs. Accept or reject changes file by file, or accept all changes at once. Select any file to open a native VS Code diff editor showing exactly what changed.

### Skills, MCP Servers, and Rules

Enable or disable agent skills, MCP servers, and rules, or add new ones in the B2C Toolkit panel.

- Skills: Pre-built B2C Commerce skills from the Agentic B2C Developer Toolkit, auto-updated on every activation. Toggle skills on or off or create your own. See [Agent Skills & Plugins](https://salesforcecommercecloud.github.io/b2c-developer-tooling/guide/agent-skills.html) in the Agentic B2C Developer Toolkit.
- Model Context Protocol (MCP) Server: The B2C Commerce DX MCP server ships out of the box, giving the agent access to tools for documentation search, cartridge debugging, logs, deployment, and SCAPI Admin API operations. Add custom MCP servers via `.mcp.json`. See [MCP Server](https://salesforcecommercecloud.github.io/b2c-developer-tooling/mcp/) in the Agentic B2C Developer Toolkit.
- Rules: Persistent developer instructions the agent respects across every session. Store them in your project, under `.afv/rules/`, and commit to version control so your whole team benefits.

## License

The Commerce Vibes extension is licensed under the [Apache 2.0 License](https://github.com/SalesforceCommerceCloud/commerce-vibes-builder/blob/latest/packages/extension/LICENSE.txt).

## See Also

- [Install and Launch the Commerce Vibes Extension](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cv-install-extension.md)
- [Build a B2C Storefront with Commerce Vibes](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cv-build-storefront-next-project.md)
