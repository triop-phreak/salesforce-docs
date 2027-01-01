---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe2cff89579af12541fb53d6283a5d859dd0a7fb5f7cac3656681d94b266339c
title: Product Catalog Management with an AI Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_headless_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_headless_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8249902a6b4a9f1214b9087ce422aac3265aeaa34611a046614c10d7336e20a2
description: A guided session loads or updates your product catalog from a table. Give an AI agent a CSV or JSON file, and the agent shows a preview of the products, selling models, and prices, flags rows that need attention, and imports the whole table in one step after you approve.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management with an AI Agent

A guided session loads or updates your product catalog from a table. Give an AI agent a CSV or JSON file, and the agent shows a preview of the products, selling models, and prices, flags rows that need attention, and imports the whole table in one step after you approve.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Scenario

You're a revenue operations specialist adding or updating dozens of products and prices in your product catalog. Instead of entering each product in Lightning Experience, you attach a CSV or JSON file to an AI agent, such as Claude, connected to the Headless 360 Model Context Protocol (MCP) server (beta) and ask the agent to import the product catalog. The agent validates the file and shows a preview that identifies which rows create a product, update an existing one, or have errors to fix. You supply the missing or incorrect values, and the agent shows the corrected preview. When you approve, the agent imports every product, selling model, and price in a single operation and tells you which products it created or updated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- An org with the Revenue Cloud Advanced license that includes the Revenue Cloud permission set licenses
- A CSV or JSON file with one row for each product. Include product name, selling model, list price, and product code. For term-defined products, include the term and the pricing term unit.
- An AI agent, such as Agentforce Vibes or Claude Code, connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) with access to Revenue Cloud skills. Agentforce Vibes doesn't require installation. Agentforce Vibes installs, enables, and updates AI skills automatically. You can manage them on the Skills page under Toolkit in Agentforce Vibes. Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.

## Suggested Technology and Experience

Recommended for Revenue Cloud users who are comfortable running an AI agent against a connected org

## Related Documentation

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)
- [Import a Product Catalog from a File with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_catalog_management.htm&release=264.0.0&type=5 "Give an AI agent, such as Claude, a CSV or JSON file to create or update products, selling models, and list prices in one import.")
- [Data Import Through CSV Files in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_import_by_using_csv_files.htm&type=5&language=en_US)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Import the product and prices from this CSV file."
    - "Add an annual termed selling model for the Lumenix product, and price it at $150."
- Fix flagged rows in the conversation. The agent tells you what's wrong with each row and suggests a fix so you can correct the rows in the agent without going back to edit the file.
- Approve each change. The agent shows a preview and pauses for your confirmation before it writes anything. Read operations require no approval.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- The agent imports the whole table in a single operation instead of creating each product separately.
- The agent matches each row to an existing product by product code first and then by stock keeping unit. A row with neither creates a product.
- The agent previews the import and saves nothing until you approve it.
- The agent reports every row that fails to import with the reason, and shows which products it created or updated.
- This skill imports products, selling models, and prices. It doesn't set up catalogs, categories, or pricing procedures.
- If the skill isn't available to you, the agent tells you. It doesn't create products in another way, so you never get a product that skipped the Revenue Cloud logic.

- **[Import a Product Catalog from a File with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_catalog_management.htm&release=264.0.0&type=5)**  
    Give an AI agent, such as Claude, a CSV or JSON file to create or update products, selling models, and list prices in one import.

## Import a Product Catalog from a File with an AI Agent

Give an AI agent, such as Claude, a CSV or JSON file to create or update products, selling models, and list prices in one import.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181031e308">User Permissions Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181031e311">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181031e308 ">To import a catalog through an AI agent:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d181031e311 ">
                  <p>Advanced CSV Data Import permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Administer Revenue Cloud Agentic APIs</p>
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

Then, import your product catalog.

1. Attach your CSV or JSON file and ask the AI agent to import it. For example, "Import the product and prices from this CSV file."
2. Review the preview table.
    
    Each row shows the product code, name, selling model, term, unit, and list price, and whether the agent creates the product, updates it, or flags it as needing a fix. If necessary, provide corrections for the flagged rows. For example, the agent tells you that a term-defined row has no pricing term unit or that a list price isn't a number and suggests a fix.
3. Approve the import.
    
    The agent doesn't save anything until you approve.
4. Review the results that the agent reads back, including any row that failed to import and the reason.
    
    Sales reps can now use these products to [create quotes](https://help.salesforce.com/s/articleView?id=ind.rm_headless_quote_management.htm&release=264.0.0&type=5 "A guided session builds and refines a quote from your AI agent. Describe the quote to the AI agent, and the agent creates the quote with every line priced, changes products and discounts, removes lines, and reprices the quote, all with your approval.").