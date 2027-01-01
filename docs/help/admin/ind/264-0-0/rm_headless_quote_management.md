---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70dc0e985630879d7dd00e9dc258cb224378e3cfc1d9526e2ec075f5aa6393c5
title: Quote Management with an AI Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_headless_quote_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_headless_quote_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f7030e94d3e3a63179c3d39125fcd6472169bdf9a5b1d032bbacf4c754a9b7a
description: A guided session builds and refines a quote from your AI agent. Describe the quote to the AI agent, and the agent creates the quote with every line priced, changes products and discounts, removes lines, and reprices the quote, all with your approval.
products:
  - Revenue Cloud
release: "264"
---
# Quote Management with an AI Agent

A guided session builds and refines a quote from your AI agent. Describe the quote to the AI agent, and the agent creates the quote with every line priced, changes products and discounts, removes lines, and reprices the quote, all with your approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Scenario

You're a sales rep preparing a quote for a customer. Instead of building the quote line by line in Lightning Experience, you connect an AI agent to the Headless 360 Model Context Protocol (MCP) server (beta) and describe the quote. The agent shows a preview of the proposed quote and saves nothing until you approve. After you do, the agent creates the quote, adds the products and quantities that you specify, and reads the quote back from the org so that you can see the prices that the pricing engine calculated. You can then change quantities, apply a discount, remove lines, or reprice the quote. Each change uses the same preview and approval.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- An org with the Revenue Cloud Advanced license that includes the Revenue Cloud permission set licenses
- An account, products, selling models, and prices that you set up in Revenue Cloud
- An AI agent, such as Agentforce Vibes or Claude Code, connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) with access to Revenue Cloud skills. Agentforce Vibes doesn't require installation. Agentforce Vibes installs, enables, and updates AI skills automatically. You can manage them on the Skills page under Toolkit in Agentforce Vibes. Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.

## Suggested Technology and Experience

Recommended for sales reps who are comfortable running an AI agent against a connected org

## Related Documentation

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)
- [Create and Manage a Quote with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_quote_management.htm&release=264.0.0&type=5 "Describe a quote to an AI agent to create it with priced lines, and then add, change, or remove lines and reprice the quote.")
- [Create a Quote](https://help.salesforce.com/s/articleView?id=ind.qocal_create_quotes.htm&type=5&language=en_US)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Create a quote for Acme and name it as Quantum Bit Q3 Initial Sale."
    - "Suggest Quantum Bit products to add to this quote."
    - "Build me a quote for Acme with 50 Pro licenses."
    - "Add 10 more licenses."
    - "Apply a 15% discount to Quantum Bit Full Solution."
    - "Take off the support add-on."
    - "Reprice this quote."
- Ask the agent to suggest products if you're not sure what to add. The agent proposes lines in a preview and saves nothing until you approve.
- Refer to records by name, such as "the Acme quote," instead of by ID.
- Approve each change. The agent shows a preview and pauses for your confirmation before it writes anything. Read operations require no approval.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- The pricing engine calculates all prices, discounts, tax, and totals. The agent never calculates a price. The preview shows the quote as not priced until the agent saves it, and then the agent reads the priced quote back from the org.
- The agent reads back every change. After each write, the agent confirms that the pricing engine calculated the prices and shows the saved lines and totals.
- Removing lines removes only the lines that you name. The agent never deletes the quote. Because removing lines is destructive, the agent asks you to confirm a second time.
- Repricing refreshes totals and doesn't change any lines.
- This skill works with Revenue Cloud quotes only. The agent declines requests about Sales Cloud quotes, Industries CPQ, or Commerce with a message and doesn't route them to Revenue Cloud tools.
- If the skill isn't available to you, the agent tells you. The agent doesn't create the quote in another way, so you never get a quote that skipped pricing and Revenue Cloud logic.

- **[Create and Manage a Quote with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_quote_management.htm&release=264.0.0&type=5)**  
    Describe a quote to an AI agent to create it with priced lines, and then add, change, or remove lines and reprice the quote.

## Create and Manage a Quote with an AI Agent

Describe a quote to an AI agent to create it with priced lines, and then add, change, or remove lines and reprice the quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76039e327">User Permissions Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76039e330">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76039e327 ">To create and manage quotes through an AI agent:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d76039e330 ">
                  <p>Salesforce Pricing Design Time User</p>
                  <p>AND</p>
                  <p>Create on Quotes</p>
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

Then, create and manage the quote.

1. Ask the AI agent to create a quote. Name the quote and provide the account name. For example, "Create a quote for Acme and name it as Quantum Bit Q3 Initial Sale."
2. Review the proposed quote preview.
    
    The preview shows the quote and account, and the agent hasn't saved anything yet. Approve, edit, or cancel.
3. Ask the agent to suggest products to add to this quote. For example, "Can you suggest Quantum Bit products to add to this quote?"
    
    The preview shows the suggested products and states that the quote isn't created yet.
4. Tell the agent which products and quantities to add. For example, "Add Quantum Bit Full Solution, 25 Quantum Bit User Licenses, and Quantum Bit Analytics."
5. Review the preview of the lines and approve it.
    
    The preview shows each product with its unit price, quantity, selling model, discount, total price, and the list price for the quote. The agent adds the lines, and the pricing engine prices them. If necessary, change the quote as needed before submitting it for approval. For example, ask the agent to change a quantity, apply a discount, or remove a line. The agent shows the affected line before it writes the change. To remove lines, you confirm a second time. Optionally, you can ask the agent to reprice the quote. The agent refreshes pricing and tax on the quote and doesn't change any lines.
6. Review the draft quote that the agent reads back and confirm that every line has a price.
    
    You can now [submit the quote for approval](https://help.salesforce.com/s/articleView?id=ind.rm_headless_approvals_management.htm&release=264.0.0&type=5 "In a guided session, you can keep deals moving through approval by working with your AI agent. Tell the agent what you want, and it submits or recalls a record for approval. You can also approve or reject the approval work items that you receive.").