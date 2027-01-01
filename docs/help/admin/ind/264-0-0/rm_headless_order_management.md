---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64f3aa0386e694ab0eb0c532bd5d4c67e5599da7043a3541132559ee11202e0d
title: Order Management with an AI Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_headless_order_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_headless_order_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7691f20608056da5a81b946c09cbb8ef571d73b77e9b70f6b0980dc6cc76f2b
description: A guided session turns a quote into an order from your AI agent. Describe what you want to an AI agent, and the agent converts the quote to a draft order, changes and reprices the lines as you direct, and activates the order after you confirm.
products:
  - Revenue Cloud
release: "264"
---
# Order Management with an AI Agent

A guided session turns a quote into an order from your AI agent. Describe what you want to an AI agent, and the agent converts the quote to a draft order, changes and reprices the lines as you direct, and activates the order after you confirm.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Scenario

You're a sales rep whose customer signed a quote. Instead of switching to Lightning Experience to book the deal, you ask an AI agent connected to the Headless 360 Model Context Protocol (MCP) server (beta) to create an order from the quote. The agent reads the quote with its lines and shows a preview of the draft order with the products, pricing, and terms carried over from the quote. After you approve, the agent creates the order as a draft. You can change lines or reprice the order, and then ask the agent to activate it. The agent reads the activated order back and shows the new assets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- An org with the Revenue Cloud Advanced license that includes the Revenue Cloud permission set licenses
- A quote that you want to convert to an order
- An AI agent, such as Agentforce Vibes or Claude Code, connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) with access to Revenue Management skills. Agentforce Vibes doesn't require installation. Agentforce Vibes installs, enables, and updates AI skills automatically. You can manage them on the Skills page under Toolkit in Agentforce Vibes. Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.

## Suggested Technology and Experience

Recommended for sales reps who are comfortable running an AI agent against a connected org

## Related Documentation

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)
- [Create and Activate an Order with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_order_management.htm&release=264.0.0&type=5 "Ask an AI agent to turn a quote into a draft order, change and reprice the lines if needed, and then activate the order.")
- [Create an Order from a Quote](https://help.salesforce.com/s/articleView?id=ind.qocal_create_orders_from_a_quote.htm&type=5&language=en_US)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Acme signed. Create the order."
    - "Start an order for Acme."
    - "Change the quantity to 50."
    - "Remove the setup fee."
    - "Activate the order."
- Tell the agent whether you want a new order or an order from a quote. The agent can do either.
- Refer to records by name, such as "the Acme quote," instead of by ID.
- Approve each change. The agent shows a preview and pauses for your confirmation before it writes anything. Read operations require no approval.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- The agent creates orders as drafts. A draft order isn't active until you ask the agent to activate it and confirm.
- If the quote has unpriced lines, ask the agent to reprice the quote before you create the order.
- A quote produces a single draft order. The agent shows what it creates in the preview.
- You can activate an order only if it has at least 1 line.
- Removing an order line is destructive, so the agent asks you to confirm a second time.
- The pricing engine calculates all prices and totals. When Revenue Cloud rejects an action, the agent shows you the reason exactly as Revenue Cloud returned it.
- This skill works with Revenue Cloud orders only. The skill declines requests about Sales Cloud orders, Industries CPQ, or Commerce with a message.
- If the skill isn't available to you, the agent tells you. It doesn't create the order in another way.

- **[Create and Activate an Order with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_order_management.htm&release=264.0.0&type=5)**  
    Ask an AI agent to turn a quote into a draft order, change and reprice the lines if needed, and then activate the order.

## Create and Activate an Order with an AI Agent

Ask an AI agent to turn a quote into a draft order, change and reprice the lines if needed, and then activate the order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213521e326">User Permissions Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213521e329">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213521e326 ">To create and manage orders through an AI agent:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d213521e329 ">
                  <p>Create Orders from Quotes</p>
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

Then, create and activate the order.

1. Ask the AI agent to create an order from your quote. For example, "Can you convert the Quantum Bit quote to an order?"
2. Review the proposed order preview and approve it.
    
    The preview shows the lines that carry over from the quote with their pricing, the quote totals, and the order's draft status. If the quote has unpriced lines, ask the agent to reprice the quote first.
3. Ask the agent to activate the order so that it stores the assets in the account.
    
    You can activate an order only if it has at least 1 line.
4. Review the activated order and its assets that the agent reads back.