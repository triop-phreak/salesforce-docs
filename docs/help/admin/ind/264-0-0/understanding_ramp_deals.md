---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50fa7598a4489fac6d5112de305ac1bdb61e97c05e8d6aca4c2d80b68788a8ae
title: Understanding Ramp Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/understanding_ramp_deals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.understanding_ramp_deals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54610034d9bfa504e99324c58dee6ee1f0089c3978135614a3abcb6dc96300a3
description: A ramp deal is a long-term sales agreement where price, quantity, and discounts vary across defined time periods called segments. Instead of quoting a flat rate across the entire contract, you break the deal into multiple segments—each with its own pricing, quantities, and discounts. This gives your customers clear, upfront visibility into how costs evolve over the life of the contract.
products:
  - Revenue Cloud
release: "264"
---
# Understanding Ramp Deals

A ramp deal is a long-term sales agreement where price, quantity, and discounts vary across defined time periods called segments. Instead of quoting a flat rate across the entire contract, you break the deal into multiple segments—each with its own pricing, quantities, and discounts. This gives your customers clear, upfront visibility into how costs evolve over the life of the contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

For example, a 3-year deal can have three annual segments: Year 1 with a 20% discount to attract a new customer, Year 2 with a 10% discount, and Year 3 at full standard rate. Manage each segment within a single transaction, so sales reps don't create separate quotes for each phase of the deal.

When an order is assetized, Revenue Cloud creates a single consolidated asset for all related line items of a ramped product across segments. For ramped bundle products, a separate asset is created for the root product and for each child product. This simplifies downstream asset management, amendments, renewals, and cancellations.

![The price waterfall of a line that has an uplift.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_deals_uplifts.png)

## When to Use Ramp Deals

Use ramp deals when:

- You're negotiating multi-year contracts where pricing, quantities, or discounts change over time.
- Your customer wants to start up small and scale—for example, 100 licenses in Year 1, 200 in Year 2, and 500 in Year 3.
- You want to offer a trial period at no additional cost before the main subscription begins.
- You're selling usage-based products and offer segment-specific rates or promotional discounts in the early stages of a contract.
- You need the full contract to appear in a single quote document rather than as separate transactions.

- **[Ramp Deals for Lines vs. Ramp Deals for Groups](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_for_groups_transition.htm&release=264.0.0&type=5)**  
    There are two types of ramp deals in Revenue Cloud - Ramp Deals for Lines and Ramp Deals for Groups.
- **[Configure Ramp Segments in Ramp Deals for Lines](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_ramp_segments.htm&release=264.0.0&type=5)**  
    Divide transaction lines into ramp segments with varying prices and quantities over time.
- **[Ramp Deal Structure for Groups](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_asset_considerations.htm&release=264.0.0&type=5)**  
    Ramp deals contain time-bounded segments with distinct pricing, quantities, and discounts. The active structural mode dictates how you organize them.
- **[Transition from Ramp Deals for Lines to Groups](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_for_groups_transition_steps.htm&release=264.0.0&type=5)**  
    If you're moving from ramp deals for lines to ramp deals for groups, follow these steps.