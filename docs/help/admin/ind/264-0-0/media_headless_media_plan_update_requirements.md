---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ff0dbcd72e2f9084a50867564d69aa9e287a7df49479aca5e62e354206f0043
title: Requirements for Updating a Media Plan and Line Items with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_update_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31a1080cafe010fd1a27ca8039eeab0c609b048a86888c25cd8535c8aa61b0b1
description: Before updating a media plan and line items, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.
products:
  - Media
release: "264"
---
# Requirements for Updating a Media Plan and Line Items with AI Tools

Before updating a media plan and line items, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

Before you begin, make sure that you have:

- Set up your org for the Salesforce Hosted MCP Servers. For information, see [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).
- Activated the Headless 360 MCP Server. For more information, see [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- Connected your coding agents. For more information, see [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Set up the Media Cloud org, and created the media plan. If you plan to update line items, make sure that the plan has at least one digital line item.
- Collected your org URL, and a user account with the listed Media Cloud permissions. The AI tool runs as this user and respects their permissions and sharing settings.
- Installed Salesforce CLI.

Make sure that you’ve these permission set licenses (PSL) assigned:

- Media Cloud Runtime (Media Cloud - Advanced assigns this PSL to the user)
- Access Agentforce For Media Cloud (Agentforce For Media Add On assigns this PSL to the user)
- Request for Proposal (Optional - Request For Proposal Add On assigns this PSL to the user )

## Suggested Technology and Experience

A media planner works in a compatible AI tool, such as Claude Code or Agentforce Vibes, that connects to your org through the Headless 360 MCP server. The tool finds the media plan recipe, asks for any details it needs, and calls Media Cloud APIs as the connected user. The tested workflow uses Claude Code.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| AI tool (For example, Claude Code or Agentforce Vibes) | Runs the recipe steps for you, asks for missing details, and confirms before it saves | Yes | Yes |
| Headless 360 MCP Server | Serves the media plan recipes and the Salesforce APIs that the AI tool calls | Yes | Yes |
| Media plan recipe (`update-media-plan-and-digital-line-item`) | Defines the steps for updating media plans and line items | Yes | Yes |

## Agentic Tips

Keep these tips in mind when you work with the agent:

- **Interaction pattern**: Describe the change that you want in natural language. The tool enters a discover phase to identify the relevant recipe and the required fields, then locates the media plan before applying edits.
- **Vague request handling**: If a request is ambiguous, the tool asks questions, such as which media plan and which line item to update.
- **Media plan verification**: If you're unsure about which line items exist, ask the tool to list them. It verifies that the media plan exists. The tool lists the plan's digital line items by product name, line number, and media type. Bundle components appear under their bundle. You can edit a bundle's components and standalone line items, but not the bundle line itself. If the plan has many line items, the tool shows the first set and asks you to narrow by product.
- **Media plan identification**: Name the media plan. If more than one plan matches, the tool lists them and asks you to choose.
- **Line item identification**: Specify a line item by line number or product name. If multiple line items share a product name, specify a line number.
- **Confirmation**: The tool shows before-and-after values so you can confirm that the update applied as intended.