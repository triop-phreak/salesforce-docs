---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619909ecfcc6d136fc208f0b75665504f585d2695eaf809f5c02329905040fd7
title: Establish Procedure Output Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_procedure_output_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_procedure_output_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24b5784712462ad2951064b0338d03214ac4e12c3ceebc6107734c04c3c38776
description: To select the definitive price for a product when pricing rules generate multiple outcomes, implement Procedure Output Resolution.
products:
  - Revenue Cloud
release: "264"
---
# Establish Procedure Output Resolution

To select the definitive price for a product when pricing rules generate multiple outcomes, implement Procedure Output Resolution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

To determine the best price, you must first configure your pricing strategies and then select the option to enable output resolution within a pricing element of a pricing procedure. There are four common best price practices that we can determine using the Procedure Output Resolution feature.

- **Minimum Price**: The lowest price available for the selected product.
- **Maximum Price**: The highest price available for the selected product.
- **Stack**: The application of discounts cumulatively for a product.
- **Sequence**: The application of discounts individually, one after another, for a product.

Procedure output resolution elegantly handles scenarios where a single product has multiple potential prices. This complexity arises whether a product, like a laptop, is listed in several price books with different list prices, or when various adjustments like volume discounts and promotions stack on top of each other to create conflicting calculations. To solve this, you define a single resolution strategy to automatically determine the final price. For instance, a strategy can be set to simply select the lowest (minimum) or highest (maximum) price from all possibilities, or it can apply the adjustments sequentially based on a specific priority, ensuring a predictable and accurate final price is always offered to the customer.

Currently, Salesforce Pricing only supports output resolution in the List Price, Price Tracking, and Price Adjustment Matrix elements. The Stack and Sequence formula options appear only when you use the Price Adjustment Matrix element of a pricing procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When you enable multi-output resolution for a List Price or Price Tracking element, make sure that every product has a matching entry in the Price Book (Decision Table). If the pricing engine doesn't find any matching records, the element treats this as a configuration error and stops the pricing process for that line item. The element doesn't default to zero or skip the step.

- **[Understand Your Resolution Variables](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_your_resolution_variables.htm&release=264.0.0&type=5)**  
    When you enable output resolution in your pricing element, you’ll see a new Resolution Variables section that will consume the details of the resolution strategy you’ve created. The variables in the Resolution Variables section must be mapped to accurate context tags.
- **[Configure Pricing Resolution Strategies](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_procedure_output_resolution_record.htm&release=264.0.0&type=5)**  
    To set a pricing resolution strategy, create a procedure output resolution record.
- **[Determine the Best Price for a Product Using Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_determine_the_best_price_using_a_pricing_procedure.htm&release=264.0.0&type=5)**  
    Use a pricing procedure to determine the best price for a product using a resolution strategy when multiple pricing options exist.