---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36bb1e7a269cadfccd48bc646b5d3ffaca83ad73047a41abc2b134aeb3f81974
title: Design Considerations for Discovering Ad Products and Verifying Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_prod_disc_inv_check_design_cons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_prod_disc_inv_check_design_cons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a87825c516038163050365318cbce7db1ea3b5e5bb16d09983976b70f3d51e15
description: Learn the essential scope guidelines and guardrails for AI-assisted ad product discovery and inventory verification.
products:
  - Media
release: "264"
---
# Design Considerations for Discovering Ad Products and Verifying Inventory

Learn the essential scope guidelines and guardrails for AI-assisted ad product discovery and inventory verification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

Review these design considerations and scope boundaries:

- The workflow only reads data. It doesn't create media plans, and it doesn't reserve or hold inventory. Availability reflects capacity at the time of the check.
- You can search by product name, price range, targeting, or any combination. When you combine them, make sure that the products match all of them.
- A price range needs both a minimum and a maximum price. If you don't name a price book or currency, the tool uses the standard price book and USD.
- To search by media type or media category, also give a price range. To include all prices, give a wide range.
- A targeting search needs at least a targeting value, such as "Canada." A category and segment are optional and narrow the search.
- The tool keeps only products in the product families that you select, and tells you how many products it removed.
- If no products match, the tool notifies you and doesn't check inventory.
- The inventory check requires at least one media channel and the flight start and end dates. The tool asks for anything that's missing and never assumes a value. If you don't provide a media channel, the tool stops after listing the products.
- The tool checks inventory for up to five products at a time. If it finds five or fewer products, it checks all of them. If it finds more than five, it asks you to narrow your criteria or name up to five products. After each check, you can name up to five more products from the list.
- Unit types come from the ad spaces of the products. If the products use two or fewer unit types, the tool uses them. If they use more than two, you select up to two. If the tool doesn't find a unit type, it uses Impressions.
- The tool reports each unit type separately and never adds different unit types together. When you check a quantity, provide its unit type.
- The tool always checks daily capacity. It checks weekly capacity only when your flight dates span at least 7 days, and monthly capacity only when they span at least 28 days. A weekly or monthly capacity record counts only when it falls entirely within your flight dates.
- Each figure is a total for the product across its matching ad spaces, media channels, and targeting over your flight dates. The maximum available is the largest of the daily, weekly, and monthly totals.
- When a product has no availability, the tool shows its capacity record count to distinguish unloaded capacity from fully booked inventory.