---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05ea6cc9d8886ccccfdacac43bd05793fc28f19a16e058f1706df123870d45e3
title: Ramp Deals in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deals_complex_long_term_multiple_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_complex_long_term_multiple_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 765973820ae52458ce2a4e9f4f7e58167c197ecf350b2232fb7a21bf9a1b68ee
description: Use ramp deals for groups to break down a long-term deal into smaller time-based segments, each with different products, quantities, discounts, and price uplifts.
products:
  - Revenue Cloud
release: "264"
---
# Ramp Deals in Revenue Cloud

Use ramp deals for groups to break down a long-term deal into smaller time-based segments, each with different products, quantities, discounts, and price uplifts.

- **[Understanding Ramp Deals](https://help.salesforce.com/s/articleView?id=ind.understanding_ramp_deals.htm&release=264.0.0&type=5)**  
    A ramp deal is a long-term sales agreement where price, quantity, and discounts vary across defined time periods called segments. Instead of quoting a flat rate across the entire contract, you break the deal into multiple segments—each with its own pricing, quantities, and discounts. This gives your customers clear, upfront visibility into how costs evolve over the life of the contract.
- **[Set Up Ramp Deals](https://help.salesforce.com/s/articleView?id=ind.setting_up_ramp_deals.htm&release=264.0.0&type=5)**  
    Prepare your system settings, clone required flows, update page layouts, and configure product segments to deploy the full ramp deal experience for sales reps.
- **[Build Ramp Deals](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_for_groups_considerations.htm&release=264.0.0&type=5)**  
    Learn how to build structured ramp deals for your groups based on your organization's administrative settings. Depending on your configuration, you can use a single global schedule per transaction or build multiple custom schedules.
- **[Add Products to a Ramp Deal](https://help.salesforce.com/s/articleView?id=ind.product_configurator_considerations_configuring_products_with_ramp_deals.htm&release=264.0.0&type=5)**  
    After creating the ramp structure, add products to segments.
- **[Manage a Ramp Deal](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deal_for_groups_manage.htm&release=264.0.0&type=5)**  
    After you create a group ramp schedule, use these actions to manage segments and lines.
- **[Ramp Deals for Usage Products](https://help.salesforce.com/s/articleView?id=ind.qocal_create_ramp_deal_for_groups_for_usage_products.htm&release=264.0.0&type=5)**  
    Use ramp deals for groups for usage products to break down a long-term deal into smaller time-based segments.
- **[Early Renewal of Ramped Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_early_renewal_of_ramped_assets.htm&release=264.0.0&type=5)**  
    You can renew one or more ramped assets before their scheduled end date to lock in pricing, consolidate contracts, or restructure a large upsell. Early renewal generates cancellation credits for the uncharged portion of the terminated segments and produces a new system-generated ramp structure on the renewal quote.
- **[Decompose and Fulfill Ramp Deals](https://help.salesforce.com/s/articleView?id=ind.dro_ramp_deal_decomposition.htm&release=264.0.0&type=5)**  
    Use Dynamic Revenue Orchestrator (DRO) to decompose, orchestrate, and assetize ramp deal orders across time segments. DRO sequences fulfillment steps, creates fulfillment assets, and processes amendments based on each segment's effective dates and values. A ramp deal contains standalone order line items divided into time segments whose price, quantity, discount, and other attributes can vary.
- **[Ramp Deals for Groups Examples](https://help.salesforce.com/s/articleView?id=ind.ramp_deals_examples.htm&release=264.0.0&type=5)**  
    Explore the following examples to see how ramp deals scale from basic, single-schedule configurations to advanced, multi-schedule scenarios.
- **[Considerations for Ramp Deals](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_ramp_deals.htm&release=264.0.0&type=5)**  
    Review these known considerations and limitations for the Ramp Deals feature.