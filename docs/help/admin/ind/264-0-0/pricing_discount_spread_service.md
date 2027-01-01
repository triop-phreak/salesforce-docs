---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddfa3ce867d87b5d0a46c216d1ab4371227e9c78d0d44bdbf3af8a9df92d530c
title: Discount Distribution Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_discount_spread_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_discount_spread_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8a5ea3db28fad456d6d854a8eb26342bcafb66f6a72839746e523b9f457fcf9
description: Apply quote-level discounts across each line item ensuring consistent and accurate pricing using the Discount Distribution Service feature in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Discount Distribution Service

Apply quote-level discounts across each line item ensuring consistent and accurate pricing using the Discount Distribution Service feature in Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

During certain sales deals, sellers want to apply discretionary discounts at the quote total level, also known as header level. When these discounts are applied to the header by a sales rep, the individual line items within the quote or quote line group must be adjusted as well to ensure accounting accuracy and facilitate reconciliation. The Discount Distribution Service ensures that these discounts are applied correctly across qualifying line items.

Additionally, you can set floor price limits to safeguard profit margins and even exclude certain products or categories from discount distributions, giving you precise control over your discounting strategy.

## What is Floor Price Limit?

Floor price limits represent the minimum prices a business establishes for its products, effectively preventing any discounts or price reductions from being applied below this pre-defined threshold.

This safeguards profit margins and maintains pricing integrity. These limits apply when the discount distribution is set to Net Unit Price, and any unapplied discount amounts are tracked in the Total Remainder Amount.

You can implement these limits by either including them in your context definition or creating a custom object for them and hydrating it with a Context Service. Both methods ensure that even with discretionary discounts, your profitability is protected.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example If the floor price limit for a mobile phone is $500 USD and a discount reduces the price to $400, the service preserves the floor price limit of $500. The remaining amount is applied to the next eligible line item. If no line items are available, any remaining amount is saved in the Total Remainder Amount tag.

## Discount Distribution Service Limits

Before adding the Discount Distribution Service element to your pricing procedure, keep the following points in mind.

- The Discount Distribution Service element must be the last element in the pricing procedure.
- The element can only be used once within a single pricing procedure.
- You can’t apply discount distribution to a pricing procedure that was used to calculate a product's derived price.
- Floor price limits are only applied when the distribution type is set to the **NetUnitPrice** variable.
- Amend and renew processes don’t account for intended price values, as they assume that (NetUnitPrice \* Quantity = ItemNetTotal). In the Discount Distribution Service element, when a discount is applied to **ItemNetTotal**, the **NetUnitPrice** isn't recalculated; it’s intended as a one-time discount.
- While Proration and Subscription elements update the **LineItemSubTotal** variable by multiplying the **ProrationMultiplier** with the **NetUnitPrice** tag, the Discount Distribution Service only utilizes the **NetUnitPrice** variable for its pricing calculations.
- If you intend to use the total subscription price, use a Formula element and provide the formula - Proration Multiplier \* NetUnitPrice. Then, use the output of this formula as the **InputPrice** variable for calculations within the Discount Distribution Service element.

- **[Understand Discount Distribution Service Terms](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_discount_distribution_service_terms.htm&release=264.0.0&type=5)**  
    Familiarize yourself with the variables and terminology you'll encounter when you configure a pricing procedure to calculate discounts using the Discount Distribution Service element.
- **[Use the Discount Distribution Service Element](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_discount_spread_service_element.htm&release=264.0.0&type=5)**  
    To calculate discounts that can be spread evenly across all line items or specifically across a subsection of line items, use the Discount Distribution Service element.
- **[Discount Distribution Service Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_discount_distribution_service_limits.htm&release=264.0.0&type=5)**  
    Before adding the Discount Distribution Service element to your pricing procedure, keep these points in mind: