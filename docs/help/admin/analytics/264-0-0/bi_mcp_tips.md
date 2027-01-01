---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f37f550659d80e2308174065947f528b7d3f046e7ce05e126b3ebac306b98e
title: CRM Analytics MCP Server Troubleshooting and Tips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_mcp_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e62a06a818e8f3a18fd1cdeb73ae0a1c7c19f4febbb239001632c79fb031053
description: Resolve connection and permission issues, and use prompts and practices that help AI clients query CRM Analytics data more accurately.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics MCP Server Troubleshooting and Tips

Resolve connection and permission issues, and use prompts and practices that help AI clients query CRM Analytics data more accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

## General Connectivity Issues

- **Server connection fails:** Confirm that CRM Analytics MCP server is on in Setup under MCP Servers. Also confirm that you created an external client app with the correct callback URL. Then confirm that you signed in to the org that contains that app before you started the OAuth flow.
- **No tools appear:** Confirm that your MCP client uses the correct server URL for your org type and that each user completed OAuth with their own Salesforce credentials. CRM Analytics MCP server doesn't support service account tokens.
- **Production org:** CRM Analytics MCP server is available in production orgs, as well as sandbox and scratch orgs. Use the server URL that matches your org type:
    - Production: `https://api.salesforce.com/platform/mcp/v1/analytics/crma-beta`
    - Sandbox or scratch org: `https://api.salesforce.com/platform/mcp/v1/sandbox/analytics/crma-beta`

## Data and Tool Access

Your MCP session runs as you. Because authentication uses your Salesforce credentials, every request respects Field-Level Security (FLS), Object-Level Security (OLS), Row-Level Security (RLS), and sharing rules. The AI client can never see data or assets that you can't see in CRM Analytics.

- **Missing datasets, dashboards, or lenses:** If the client reports that an asset is unavailable, or a `list_` call returns fewer items than you expect, you likely lack permission to that asset. Confirm that you have access to the app or asset and that your permission set grants CRM Analytics access.
- **API limits:** MCP tool calls count against your org's Wave API limits. Check usage in Setup under API Usage.

See the [Troubleshooting Guide](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/troubleshooting-overview.html) for more information.

## Tips for Better Results

- **Describe the goal, not the tool:** Say "Show me open opportunities by stage" rather than "call list\_datasets." The AI client selects the tools.
- **Improve query accuracy with field descriptions:** Adding field labels and descriptions to your dataset extended metadata (XMD) helps the AI client generate more accurate SAQL.
- **Refine complex queries:** Nested groupings, multi-dataset joins, or advanced SAQL functions can require follow-up prompts to get the exact result.

## Example Prompts

Use these prompts in a new session to discover assets, inspect schema, and ask questions of your data.

  
| User Prompt | Tool Called | Purpose |
| --- | --- | --- |
| What analytics apps do I have access to? | `list_folders` | Returns the folders (apps) that hold your dashboards, datasets, and lenses. Use the results to scope later searches. |
| What CRM Analytics datasets do I have access to right now? | `list_datasets` | Retrieves dataset names, labels, and IDs available in your security context. |
| Show me all the dashboards in my Sales Application folder. | `list_dashboards` | Locates prebuilt dashboards for a specific app or business unit. |
| List all the saved explorations I'm permitted to view. | `list_lenses` | Gathers an inventory of saved lenses and the datasets they reference. |
| Give me the full metadata for the Executive Pipeline dataset. | `get_dataset` | Returns dataset details, including the current version ID needed to query it. |
| What are the exact fields, dimensions, and measures in the Opportunity dataset? | `get_xmd` | Provides field API names, data types, and labels so the client can build syntactically correct SAQL. |
| What were our top 10 accounts by revenue last fiscal year? | `execute_query` | Inspects the dataset schema, generates a SAQL query, and returns structured results. |
| What was the total pipeline by region last quarter? | `execute_query` | Performs grouping and filtering using SAQL. |
| Show me rep performance versus quota this month. | `execute_query` | Runs a query and returns rows and column metadata as structured JSON. |

## Beta Feedback and Support

This server is available as a beta release. Your feedback shapes the generally available (GA) experience.

- Share feedback with your Salesforce account team, or submit it in the Trailblazer Community group for this program.
- Check the release notes for each update for known issues and workarounds.
- Contact Salesforce Support for technical issues during setup, and reference CRM Analytics MCP server (Beta).