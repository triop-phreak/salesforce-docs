---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a55268654ceb9872cb32cb5444fad73787c080299ba60896a1f662b4f7e9911
title: Metadata Experts MCP Server (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/einsteinfordevs/guides/files/mdexperts.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/mdexperts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b12baca744f6684dca54b49181c4de8bbd274df0f5a2a94380a56b905078e4f9
---
# Metadata Experts MCP Server (Beta)

**note:** Available in: Production, Developer, sandbox, and scratch orgs that have MCPService permission enabled.

## Supported Editions

The Metadata Experts MCP Server (Beta) is available in the following Salesforce editions:

- Developer
- Enterprise

## Overview

The Metadata Experts MCP Server (Beta) is one of many Salesforce hosted MCP servers designed for high-quality metadata generation.

To use the Metadata Experts server in Agentforce Vibes, you must first activate the Salesforce Hosted MCP server in your org Setup page.

1. From Setup, in the Quick Find box, enter MCP, and then select **MCP Servers**.
2. From the list of MCP servers on the MCP Servers page, navigate to **metadata-experts** and click **Activate**.

To enable the Metadata Experts MCP server in Agentforce Vibes, click the `☰`icon on the top-right corner of the Agentforce Vibes panel, and toggle the Metadata Experts MCP server.

In Agentforce Vibes, Skills and MCP tools work together to help you generate high-quality Salesforce metadata. Skills interpret your intent and guide the task, while MCP tools handle the underlying execution.
These Salesforce metadata skills are enabled by default and work alongside the Metadata Experts MCP server to deliver accurate results.
You can view and manage Skills by clicking the ⚖️ icon at the bottom of the Agentforce Vibes panel and opening the Skills tab.
For example, when you ask to generate a Validation Rule, Agentforce Vibes automatically selects the appropriate Skill based on your request and uses the relevant MCP tools to complete the task.

## MCP Server Details

| Server Name               | Tool Name               | Tool Description                                                                            |
| :------------------------ | :---------------------- | :------------------------------------------------------------------------------------------ |
| platform/metadata-experts | execute_metadata_action | Executes core business logic for Salesforce metadata experts for registered metadata types. |

## See Also

[Skills for Metadata Experts MCP](https://github.com/forcedotcom/afv-library/tree/main/skills)
