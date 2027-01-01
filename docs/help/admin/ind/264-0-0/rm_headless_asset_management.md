---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3f400aa631a09820cfb9e2a21a3cc737e3cd8203e0f4fdbe93da8f5d3a7ae92
title: Asset Management with an AI Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_headless_asset_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_headless_asset_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fbab961dc6ce7c2178a800a865435552288e43821e14de70077774ae8850b4e
description: A guided session shows the assets that a customer owns and manages their lifecycle from your AI agent. Describe the account and the change that you want to make to the AI agent. The agent provisions the assets and amends, renews, or cancels them with a priced quote or order for you to review.
products:
  - Revenue Cloud
release: "264"
---
# Asset Management with an AI Agent

A guided session shows the assets that a customer owns and manages their lifecycle from your AI agent. Describe the account and the change that you want to make to the AI agent. The agent provisions the assets and amends, renews, or cancels them with a priced quote or order for you to review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Scenario

You're a sales rep reviewing a customer's assets and deciding what's next. Instead of searching for assets in Lightning Experience, you ask an AI agent connected to the Headless 360 Model Context Protocol (MCP) server (beta) to show the assets for an account. You pick an asset and tell the agent what to do, such as adding seats, renewing it for another year, or canceling it. The agent shows a preview of the change, and after you approve it, creates a priced quote or order. The agent then reads the result back so that you can review the pricing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- An org with the Revenue Cloud Advanced license that includes the Revenue Cloud permission set licenses
- An activated order that you want to provision assets from
- An AI agent, such as Agentforce Vibes or Claude Code, connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) with access to Revenue Management skills. Agentforce Vibes doesn't require installation. Agentforce Vibes installs, enables, and updates AI skills automatically. You can manage them on the Skills page under Toolkit in Agentforce Vibes. Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.

## Suggested Technology and Experience

Recommended for sales reps who are comfortable running an AI agent against a connected org

## Related Documentation

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)
- [View, Renew, Amend, or Cancel Assets with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_asset_management.htm&release=264.0.0&type=5 "Ask an AI agent to show the assets that a customer owns, and then provision, amend, renew, or cancel an asset with a priced quote or order.")
- [View and Manage Assets in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_manage_assets_in_revenue_cloud.htm&type=5&language=en_US)
- [Amending, Renewing, and Canceling Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_assets_in_revenue_lifecycle_management.htm&type=5&language=en_US)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "What does Acme have?"
    - "Provision what they bought."
    - "Add 20 more licenses."
    - "Renew their subscription for another year."
    - "Cancel the contract."
- Refer to records by name, such as "the Acme quote," instead of by ID.
- Approve each change. The agent shows a preview and pauses for your confirmation before it writes anything. Read operations require no approval.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- Viewing assets is read-only. Nothing changes until you approve a change.
- The agent makes one lifecycle change per request. Amend, renew, and cancel each act on the customer's top-level product, not on individual bundle components.
- Every change comes back as a priced quote or order, which the agent reads back so that you can review the pricing.
- Canceling an asset is destructive, so the agent asks you to confirm a second time.
- The pricing engine calculates all prices. The agent doesn't calculate prices or total contract value itself.
- If the skill isn't available to you, the agent tells you. It doesn't create or change assets in another way.

- **[View, Renew, Amend, or Cancel Assets with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_asset_management.htm&release=264.0.0&type=5)**  
    Ask an AI agent to show the assets that a customer owns, and then provision, amend, renew, or cancel an asset with a priced quote or order.

## View, Renew, Amend, or Cancel Assets with an AI Agent

Ask an AI agent to show the assets that a customer owns, and then provision, amend, renew, or cancel an asset with a priced quote or order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65321e323">User Permissions Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65321e326">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65321e323 ">To view and manage assets through an AI agent:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d65321e326 ">
                  <p>Manage Revenue Cloud user permission set</p>
                  <p>AND</p>
                  <p>Read, Create, Edit, and Delete on Assets</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Access Revenue Cloud Agentic APIs</p>
                </td>

              </tr>
            </tbody>
          </table>

You need the same permissions as in Lightning Experience and the agentic permission. The agent acts as your authenticated user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

Before you start:

- [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html) for the Salesforce Hosted Model Context Protocol (MCP) servers, including an External Client App with the `mcp_api` scope.
- Activate the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your AI agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.

Then, manage the assets.

1. Ask the AI agent to show the assets for an account. For example, "Can you show me the assets for the Acme account?"
    
    The agent lists each asset with its quantity, start and end dates, and status.
2. Tell the agent which asset to act on and what to do. For example, "Make a renewal quote for Quantum Bit Full Solution."
    
    You can amend an asset, such as by adding seats, renew it, or cancel it. The agent makes one change per request on the top-level product.
3. Review the proposed change and approve it.
4. Review the priced quote that the agent reads back.
    
    You can change the quote and approve each change. For example, ask the agent to apply a discount to a line or to reprice. The agent shows the change before it writes it.