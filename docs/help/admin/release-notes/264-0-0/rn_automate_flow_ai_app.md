---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 877135a744fcebe7ee79f86fc778bd480a54354152c494f26e276506868b1fa7
title: Build and Manage Flows in Your AI App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_ai_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_ai_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed8dc8f685ddd19df9d26d06da1acc71971741ea0458c01c91fe0d6d7027c313
description: Describe the automation that you want in Claude Code or VS Code. Then, the AI builds, edits, summarizes, tests, and debugs the flow in your org.
products:
  - Cross Cloud
release: "264"
---
# Build and Manage Flows in Your AI App

Describe the automation that you want in Claude Code or VS Code. Then, the AI builds, edits, summarizes, tests, and debugs the flow in your org.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations. You need an Agentforce or Einstein 1 entitlement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Building and managing flows with AI in Claude Code or VS Code is available for standard use at no additional cost in sandbox orgs, scratch orgs, and developer orgs. To help ensure platform stability and fair access for all customers, high-volume usage is subject to future fair use policies. Salesforce will provide at least thirty (30) days' advance notice before introducing any usage limits or consumption pricing for high-volume usage.

**Who:** To build and manage flows with AI in VS Code, you need the Agentforce Platform Developer and Admin permission set license (PSL). Users also need the Agentforce Developer and Admin Tools permission set. Using AI to build and manage flows in Claude Code doesn't require additional permissions. AI acts within the connected user's permissions and standard Flow Builder access, so users can do only what they're allowed to do. AI can't activate, deactivate, or delete a flow. You have to do those tasks in Flow Builder.

**Why:** Authoring and understanding complex flows is time-consuming and can be difficult for beginners. Building and managing flows with AI meets you in the tools where you work and handles the complexity for you.

**How:** To start working with flows in Claude Code, activate the Headless 360 MCP Server for your Salesforce org. Learn more in [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.html?d=afx).

To start working with flows in VS Code, install and set up Agentforce Vibes for your Salesforce org. Learn more in [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html).

When you build and manage flows with AI in your AI app, you can:

- Generate a record-triggered, screen, autolaunched (no trigger), schedule-triggered, or segment-triggered flow from a natural-language description, with the correct process and trigger type, objects and fields, branching, and error handling.
- Edit an existing flow by adding or changing branches, conditions, actions, and screens, then revalidate it.
- Summarize what an unfamiliar flow and its elements do in plain language before you change it.
- Test and debug AI-drafted flows through the debug and test tools.

When generating a flow, the AI agent runs a plan phase that gathers org context, confirms records and fields, and checks security and established best practices. You approve the plan before the AI agent builds. A security check runs continuously while the AI agent plans and edits, and warns you about flow best practices and security violations before you save anything. Before the AI agent takes any action, it tells you whether the step is read only, changes a flow, or is destructive, so you can decide whether to proceed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Building and managing flows in an AI app doesn't support groups, which organize related flow elements into named, collapsible sections. When the AI agent builds, edits, or summarizes a flow, it doesn't create, edit, or interpret groups.

#### See Also

- [_Salesforce Help_: Build and Manage Flows with AI in Your AI App](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_ai_app.htm&type=5&language=en_US)