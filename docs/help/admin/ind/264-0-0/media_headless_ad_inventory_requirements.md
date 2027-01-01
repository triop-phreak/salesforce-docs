---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a24046a464f13fb16b3fcaf6f5025d95aa114b962325f4d7a81a4dacc41cf6e5
title: Requirements for Building Ad Inventory Data with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_ad_inventory_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_inventory_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf276988e459c0cde4d822fc0ef5a282f5d146db78f5073a8d70c0aa4e10460
description: Before setting up ad inventory data, provision your Media Cloud org with required features and permissions, and configure your ad products. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.
products:
  - Media
release: "264"
---
# Requirements for Building Ad Inventory Data with AI Tools

Before setting up ad inventory data, provision your Media Cloud org with required features and permissions, and configure your ad products. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, make sure that you have:

- Set up your org for the Salesforce Hosted MCP Servers. For information, see [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).
- Activated the [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Provisioned the Media Cloud org and turn on the features.
- Collected the URL and admin credentials for the target org.
- Configured the ad products.
- Configured Claude Code or Agentforce Vibes to run the MediaInventoryCalendarSetup Setup Operation Recipe (SOR) files).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.
- Make sure that Salesforce CLI is available.

Make sure that you have these products and features turned on:

- Media Cloud
- Advertising inventory Calendar

Make sure that you have these permissions and permission sets turned on:

- Media Cloud Designer
- View Setup and Configuration
- Customize Application

## Suggested Technology and Experience

To run this setup, an admin directs an AI coding agent, such as Claude Code or Agentforce Vibes, that calls headless Salesforce setup APIs. The tested workflow uses Claude Code or Agentforce Vibes as the agent. When a headless metadata call isn't available, the workflow falls back to the Salesforce CLI.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| Coding agent (Claude Code or Agentforce Vibes) | Reads org state and runs the setup steps | Yes | Yes |
| Headless MCP server | Exposes the headless setup and metadata routes that the agent calls | Yes | Yes |
| Headless metadata skill (SOR steps that call the `/headless/metadata` route) | Applies the setup metadata during the workflow | Yes | Yes |
| Ad inventory calendar data recipe (`MediaInventoryCalendarSetup`) | Drives the ad inventory calendar data setup path | Yes | Yes |
| Salesforce CLI (`sf`) | Fall back to deploy metadata when a headless route is unavailable | Yes | Conditional (fallback) |

## Agentic Tips

- Interaction pattern: The agent first establishes intent, then analyzes the current state and presents its findings. Then it walks through remediation options, then confirms readiness before creating or updating records, and finally supports verification of the ad inventory calendar.
- Approvals: At every intent step, the agent presents a set of predefined choices and confirms your selection, and it summarizes what it understood before acting. In remediation, it suggests one or more remediation steps and runs only the option you select. It confirms it’s ready before proceeding with ad inventory record creation or updates.
- Context to provide: Be ready to answer the agent's scoping questions:
    - Whether you're creating records or editing existing ones
    - Which single media type to work on
    - Whether to cover one product or all active products
    - Whether records have maximum availability or a mix of available and used
    - The date range to generate data for
    - Whether random inventory values are acceptable, or you want to set guardrails