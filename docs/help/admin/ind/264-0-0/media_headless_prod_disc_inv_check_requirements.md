---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dc732fcd3fafd347a7d302224991cf969e51f57a4ba1d7712b1df036a2909f5
title: Requirements for Discovering Ad Products and Verifying Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_prod_disc_inv_check_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cf006f830d56abe872ec957263148078336f66764e35f1c6588cacc01af929a
description: Before discovering ad products and verifying the inventory, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI tool, such as Claude Code or Agentforce Vibes, to your org.
products:
  - Media
release: "264"
---
# Requirements for Discovering Ad Products and Verifying Inventory

Before discovering ad products and verifying the inventory, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI tool, such as Claude Code or Agentforce Vibes, to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

Before you begin, make sure that you have:

- Set up your org for the Salesforce Hosted MCP Servers. For information, see [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).
- Activated the Headless 360 MCP Server. For more information, see [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- Connected your AI tool to your org. For more information, see [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Enabled Media Cloud Agentforce, and assigned the Access Agentforce For Media Cloud permission set to the user. The product search requires it.
- Installed Salesforce CLI. You use Salesforce CLI once, during this setup, to log in to your org and register the connection. The workflow itself doesn't use Salesforce CLI.
- Set up the data that the workflow reads:
    - Active ad products with price book entries.
    - Ad spaces linked to those products, each with a unit of measure, such as impressions.
    - Ad space capacity records that cover the flight dates that you want to check. Without them, the inventory check returns no availability.
    - Media channels.
    - If you search by targeting, the targeting values associated with your ad products.
- (RFP only) Turned on RFP Management, and extracted a summary for the RFP that you want to use. The tool reads the RFP's summary, not its attached files.
- Collected your org URL and a user account with the permissions listed here. The AI tool runs as this user and respects their permissions and sharing settings. Don't paste credentials into a prompt.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

For Claude Code, install the Salesforce Development plugin, which provides Salesforce-specific skills and org context through hosted MCP servers.

Make sure that you’ve these permission set licenses (PSL) assigned:

- Media Cloud Runtime (Media Cloud - Advanced assigns this PSL to the user)
- Access Agentforce For Media Cloud (Agentforce For Media Add On assigns this PSL to the user)
- Request for Proposal (Optional - Request For Proposal Add On assigns this PSL to the user )

## Suggested Technology and Experience

A media planner works with a compatible AI tool, such as Claude Code or Agentforce Vibes, that connects to your org through the Headless 360 MCP Server. The tool finds the product discovery and inventory recipe, asks for any details it needs, and calls Media Cloud APIs as the connected user. The workflow only reads data. It doesn't create or change records. The tested workflow uses Claude Code.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| AI tool (For example, Claude Code or Agentforce Vibes) | Runs the recipe steps for you, asks for missing details, and waits for you to confirm matches and choices | Yes | Yes |
| Headless 360 MCP Server | Serves the ad product discovery and inventory verification recipe and the Salesforce APIs that the AI tool calls | Yes | Yes |
| Discover ad products and verify inventory recipe (`media-product-discovery-inventory-verification`) | Defines the steps for ad product discovery and inventory verification | Yes | Yes |

## Agentic Tips

Keep these tips in mind when you work with the agent:

- **Prompts**: Use one of these ways to start:
    
    - Describe what you're looking for, for example, "Find display products priced between $5 and $20 that target ages 25–34." The tool tells you which criteria it detected so that you can correct anything it misread.
    - Ask the tool to use a Request for Proposal (RFP). The tool prompts for an account, lists its five most recently modified RFPs, and asks you to select an RFP and summary version. It then reads the targeting, media channels, and flight dates from that summary.
    
    If your prompt doesn't include any criteria, the tool asks whether you want to enter them or use an RFP.
- **Context to provide:**
    - **Search criteria**: a product name phrase, a price range, targeting, or any combination.
    - **Product name** (optional): a search phrase.
    - **Price range** (if filtering by price): a minimum and a maximum price. A media type or media category filter also requires a price range.
    - **Price book** (optional): defaults to the standard price book.
    - **Currency** (optional): defaults to USD.
    - **Media type or media category** (optional): requires a price range.
    - **Targeting** (if filtering by targeting): a targeting value, such as **25 to 34**, **Canada**, or **India**. Optionally, its category and segment, such as **Demographics** and **Age**. A category alone can't filter.
    - **Product families** (optional): the families to include for product discovery. If you don't name any, the tool lists the families in your org.
    - **Media channels** (required for the inventory check): the channels to check inventory for, where campaign ads run.
    - **Flight dates** (required for the inventory check): the campaign start and end dates.
    - **Quantity** (to validate a quantity): the amount that you want to book and its unit type, such as 500,000 impressions.
    - **Unit types** (only if more than two exist): pick up to two.
    - **RFP account** (required only when you use an RFP): the account whose RFPs you want to use.
- **Checkpoints:**
    - When you use an RFP, it shows which summary fields it plans to read for the targeting, media channels, start date, and end date. Confirm or correct them. The tool always asks, even when the match looks obvious.
    - When a targeting value or media channel doesn't exactly match a record in your org, the tool suggests a match for you to confirm. When a value matches more than one record, it asks you to select one.
    - When it finds more than five products, it asks you to narrow your criteria or name up to five products.
    - When the products use more than two unit types, it asks you to select up to two.
- **Output:**
    
    For each product and unit type, the tool shows the available and total capacity at the daily, weekly, and monthly levels over your flight dates. It also shows the number of capacity records for each figure, and the maximum available. When you give a quantity, the tool tells you whether the quantity fits within the maximum available for that unit type.