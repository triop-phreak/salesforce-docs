---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18ba915af0cbd2051ecdcbe09a9adda6fcae69c62affd17d35a14c6543d06298
title: Discover Ad Products and Verify Inventory Availability by Using AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_prod_disc_inv_check_set_up_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_set_up_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d864747cd4d2c030a08221bb72c8d99d6cd4568e2bbbd1692bbdf287ef554df0
description: Use natural language prompts in headless AI tools such as Claude Code or Agentforce Vibes to discover ad products that match campaign criteria. Automatically verify inventory availability for your flight window and validate your requested quantity against the highest available daily, weekly, or monthly capacity, without manual searching.
products:
  - Media
release: "264"
---
# Discover Ad Products and Verify Inventory Availability by Using AI Tools

Use natural language prompts in headless AI tools such as Claude Code or Agentforce Vibes to discover ad products that match campaign criteria. Automatically verify inventory availability for your flight window and validate your requested quantity against the highest available daily, weekly, or monthly capacity, without manual searching.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

Before you begin, confirm that a compatible AI tool is connected to your org as a user with the permissions in[Requirements for Discovering Ad Products and Verifying Inventory](https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_requirements.htm&release=264.0.0&type=5 "Before discovering ad products and verifying the inventory, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI tool, such as Claude Code or Agentforce Vibes, to your org.").

1. Start a request in one of these ways:
    - Describe your search criteria, for example, "Find video products priced between $10 and $30 that target ages 25–34." The tool shows the criteria that it detected. Correct anything that it misread.
    - Ask the tool to use a request for proposal (RFP). Give the account name, pick one of the account's five most recently modified RFPs, and pick a summary version. Confirm or correct the summary fields that the tool plans to read. You can then add more criteria.
2. If you search by targeting, confirm any targeting value that the tool matched for you.
3. Select the product families to include. If you named a family in your request, the tool skips this step.
    
    The tool lists the matching ad products, grouped by family.
4. If the tool finds more than five products, narrow your criteria, or name up to five products to check. If it finds five or fewer, the tool checks all of them.
5. If you haven't already, give one or more media channels and the flight start and end dates.
6. If the products use more than two unit types, select up to two.
    
    The tool shows the availability for each product and unit type for your flight dates. Weekly results appear only when flight dates span at least 7 days, and monthly results require at least 28 days. The tool indicates any skipped capacity levels.
7. Select what to do next.
    - To check whether a quantity is available, give the quantity and its unit type, such as 500,000 impressions. If it's available, you can create a media plan.
    - To check other products from the list, name up to five more products.