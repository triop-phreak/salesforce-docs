---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 396bab16dda871b4e22f13eeafdf1d8dff4375739a053486f00e89157393fbc1
title: Calculate Aggregate Prices for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_aggregate_price_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_aggregate_price_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe1bdd966576b778acc43286a95737f4bba9043a6e41da6fc16076dd4f364eeb
description: Determine the aggregate prices of a group of products by defining aggregation at multiple line item layers and ensuring pricing is calculated at the configured levels.
products:
  - Revenue Cloud
release: "264"
---
# Calculate Aggregate Prices for Products

Determine the aggregate prices of a group of products by defining aggregation at multiple line item layers and ensuring pricing is calculated at the configured levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Aggregate pricing summarizes prices at different levels of your sales process, providing a clear understanding of costs for bundles, quotes, or specific quote sections. The Roll-Up feature within Aggregate Price defines how prices consolidate, allowing you to specify fields like list price, discount, or net price for inclusion. By selecting Roll Up Price, you can calculate a group's total cost by first determining each child product's price and then adding that to a parent product.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

Aggregate Pricing doesn't support derived products on quote line items.

To ensure accurate calculations, we recommend placing the Aggregate Price element after the Derived Price element within your procedure. You should also include a Where condition to target only the contributing lines. This approach maintains consistency when using the Map Line Item element in discovery procedures for derived pricing.

- **[Use the Aggregate Price Element](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_aggregate_price_element.htm&release=264.0.0&type=5)**  
    Aggregate and show the price of a group of products based on product categories, product types, or other groups of line items.
- **[Roll Up Pricing Using the Aggregate Price Element](https://help.salesforce.com/s/articleView?id=ind.pricing_roll_up_pricing_using_the_aggregate_price_element.htm&release=264.0.0&type=5)**  
    Calculate the total price of a group of products using the Roll Up Price option using the Aggregate Price element. When you enable roll up price, the element first determines the price of each child product, and then, adds the total to a parent product.