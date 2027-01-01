---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a81d2628db029c314d51b0d49971c62ebc892c7f532acf0b4652cd122e5d26ae
title: Discover Ad Products and Verify Inventory Availability with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_prod_disc_inv_check_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bc099b38c3dd264175e6e297893327d2966bfc191cd5661def52505e105f02d
description: Use a headless AI tool to discover ad products that fit a campaign brief and verify inventory availability. In one conversation, you can complete these tasks without searching products and inventory by hand. Working in a tool, such as Claude Code or Agentforce Vibes, describe your campaign criteria in natural language. The tool discovers ad products that match your criteria, such as price range or targeting. It then identifies the unit types that the filtered products use. Finally, it checks daily, weekly, and monthly inventory over your flight dates. The tool validates your requested quantity against the highest available inventory among the daily, weekly, and monthly figures, separately for each unit type. An accelerated path reads the targeting, media channels, and flight dates from an RFP's summary. You confirm availability before you build a media plan or respond to an RFP.
products:
  - Media
release: "264"
---
# Discover Ad Products and Verify Inventory Availability with AI Tools

Use a headless AI tool to discover ad products that fit a campaign brief and verify inventory availability. In one conversation, you can complete these tasks without searching products and inventory by hand. Working in a tool, such as Claude Code or Agentforce Vibes, describe your campaign criteria in natural language. The tool discovers ad products that match your criteria, such as price range or targeting. It then identifies the unit types that the filtered products use. Finally, it checks daily, weekly, and monthly inventory over your flight dates. The tool validates your requested quantity against the highest available inventory among the daily, weekly, and monthly figures, separately for each unit type. An accelerated path reads the targeting, media channels, and flight dates from an RFP's summary. You confirm availability before you build a media plan or respond to an RFP.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

## Scenario

John, a media planner at Stellar Media, manually searches product databases and inventory systems for each campaign brief. This manual process is slow and increases the risk of ad overbooking.

John provides campaign criteria to a headless AI tool, such as Claude Code or Agentforce Vibes. The tool automatically discovers and filters products, fetches unit types, and verifies daily, weekly, and monthly inventory availability. For request for proposal (RFP) workflows, the tool reads the RFP summary and runs the same automated availability checks.

Stellar Media validates inventory availability earlier in the planning lifecycle and eliminates repetitive manual data entry. John can confirm availability before building a media plan or responding to an RFP.

- **[Requirements for Discovering Ad Products and Verifying Inventory](https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_requirements.htm&release=264.0.0&type=5)**  
    Before discovering ad products and verifying the inventory, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI tool, such as Claude Code or Agentforce Vibes, to your org.
- **[Design Considerations for Discovering Ad Products and Verifying Inventory](https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_design_cons.htm&release=264.0.0&type=5)**  
    Learn the essential scope guidelines and guardrails for AI-assisted ad product discovery and inventory verification.
- **[Discover Ad Products and Verify Inventory Availability by Using AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_set_up_with_ai.htm&release=264.0.0&type=5)**  
    Use natural language prompts in headless AI tools such as Claude Code or Agentforce Vibes to discover ad products that match campaign criteria. Automatically verify inventory availability for your flight window and validate your requested quantity against the highest available daily, weekly, or monthly capacity, without manual searching.