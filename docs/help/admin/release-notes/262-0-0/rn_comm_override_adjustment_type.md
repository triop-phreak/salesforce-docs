---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17f8aba14548d0cc4890587ad308e9a0acd42cd519d83b68faed5dbc46b1d3e5
title: Set Exact Prices with Override Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comm_override_adjustment_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_override_adjustment_type.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7ba271cecef98689f098f7312ced8ee0caec0fdbf75c2313555cd0c7d5b2fb2
description: Apply a flat selling price instead of calculating a discount from the product's current price by using the Override adjustment type.
products:
  - Cross Cloud
release: "262"
---
# Set Exact Prices with Override Adjustments

Apply a flat selling price instead of calculating a discount from the product's current price by using the Override adjustment type.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions with Revenue Cloud Advanced Edition.

**How:** In Store Settings, turn on Advanced Pricing for Commerce Powered by Revenue Cloud. When you create or edit a Price Adjustment Tier, select **Override** as the tier type. In Experience Builder, go to Product page, remove the **Tiered Discounts** component, add the **Pricing Tier Table** component, and then publish the store.

![Manage price adjustments by using Override as the adjustment type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_262_9_comm_override_pricing.png)

#### See Also

- [_Salesforce Help_: Set Up Tiered Pricing for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_pas.htm&language=en_US)
- [_Salesforce Help_: Advanced Pricing for Commerce Powered by Revenue Cloud](https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_for_commerce_stores.htm&language=en_US)