---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 673988ccd6e0f6de3dfb36fa19c4b0ef9b08bc244b74e5d826331ec5a5813e4c
title: Builder Central Terminology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_terminology.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_terminology.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7bf6933ef8cd98c879434126a26b531ac84319b49f3e9eeca187b0a0213b4e5
description: Learn the key terms that you see as you build apps with Builder Central.
products:
  - Platform
release: "264"
---
# Builder Central Terminology

Learn the key terms that you see as you build apps with Builder Central.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

App

What you build with Builder Central. An app can be a Lightning app, an Experience Cloud site, a multi-framework app, or a portal. The Builder Central Agent creates its data model, automation, and interface, and where relevant adds an agent.

Chat

The conversational surface where you describe what you want and refine it in plain language.

Builder Central Agent (Agent)

The AI agent you converse with in Builder Central. It proposes the project details, builds your app, and refines it based on what you describe. It's different from an agent that you add to the app you build in Builder Central.

Workspace

Your personal space in Builder Central, where your projects and chat history live. It's scoped to you and to the org you're working in, so it isn't shared with other users in that org.

Explorer

The workspace panel where you review and edit what the agent creates. It holds the project details, the Design preview, and the metadata visualizations for your app.

Project Details

The outline the agent proposes before it builds, listing the objects, agent behavior, and what the app includes. You review it and tell the agent to go ahead and start building.

Design

The in-app view of your app's interface. It renders the UI so you can check the layout and navigation and refine the app design, but it doesn't read your org's data.

Preview org (Beta)

A temporary copy of your sandbox, used to validate your app and other metadata. It copies the sandbox's data and metadata, but not external connections. It's tied to your project and expires after 24 hours, and the copied data and metadata expire with it. Your metadata remains in your project. A preview org is different from Sandbox Preview, which lets you test the upcoming Salesforce release in your sandbox before it's available in production.

Preview (Beta)

The button that deploys your app and other metadata to a preview org, where you can validate them before you publish. Preview deploys agents to the preview org but doesn’t publish them. To validate an agent, publish it to your sandbox. Preview orgs don’t support Data 360.

Metadata visualizations

Interactive visual representations of the metadata that the agent generates, so you can review it without reading XML. They're available for data models, agents, flows, Flexipages, permission sets, and other supported metadata types.

Setup with Agentforce

The guided way to configure your org and troubleshoot setup tasks with Agentforce, distinct from Builder Central's build flow.

Agentforce Vibes

The pro-code tool used in a code editor (VS Code) when you need to write and manage code directly.

Deploy

The process of copying your published changes from your source org to a target org.

Source org

The org where you build and publish your app in Builder Central.

Target org

The sandbox or production org that you deploy your app to.

Lifecycle Center

The Salesforce product where your team governs, manages, and releases changes.

Publish

Pushes your app's metadata to the org where you’re logged in to Builder Central. To copy your app to another org, deploy it instead.