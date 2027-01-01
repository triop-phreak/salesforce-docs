---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13617307c56eeaffc824500d6e7307d01a572297646394dcfee204f4dbbf73c8
title: Implement Derived Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_derived_price.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_derived_price.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec997de6902b3b204b489983864bc6362d75ec4429883813b0222c101dd9eeba
description: To accurately calculate a product’s price from another pricing source, such as a product or an asset, or the overall quote value, use the Derived Price feature.
products:
  - Revenue Cloud
release: "264"
---
# Implement Derived Pricing

To accurately calculate a product’s price from another pricing source, such as a product or an asset, or the overall quote value, use the Derived Price feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Derived pricing functions by establishing clear relationships between a derived product (the product whose price is being calculated) and a source for that calculation. This source can be a source product (providing the basis for the calculation) or even the aggregate value of the entire transaction.

Before you begin implementing derived pricing, it's crucial to understand these key concepts:

The **Pricing Source** indicates where the pricing information originates.

 
| Pricing Source | Description |
| --- | --- |
| Product | The price is derived from one or more specific products within a transaction. |
| Header | The price is derived from the total cost of all products in the transaction cart. |

The **Pricing Scope** determines the method by which the derived price is calculated, and your choice depends on the selected pricing source.

 
| Pricing scope | Description |
| --- | --- |
| Transactional | The price is derived from one or more specific products within a transaction. |
| Non-transactional | The price is derived from the total price of all assets on the account with the same product ID as the source product. |
| Both | Allows for a combination of both transactional and non-transactional scopes. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When you select Non-transactional, you still specify a source product in the derived price record. The pricing engine uses the source product to find which assets on the account to include in the price calculation.

By setting up your derived products and defining specific pricing rules and formulas, the system automatically determines their price when added to a quote or order. This eliminates manual calculations, reduces errors, and allows for flexible, automated pricing that adapts to various business needs.

- **[Prerequisites to Build Discovery and Derived Price Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_calculate_the_derived_price.htm&release=264.0.0&type=5)**  
    Before you begin creating discovery procedures to locate pricing data for your products and assets, or to calculate a product’s derived price, ensure you have completed the following prerequisites. A fundamental understanding of these concepts is crucial for the successful implementation and operation of your pricing strategies.
- **[Discover Pricing Factors](https://help.salesforce.com/s/articleView?id=ind.pricing_discovery_procedure_for_pricing.htm&release=264.0.0&type=5)**  
    To accurately calculate a product's derived price, discovery procedures gather contributing factors and store them within a defined context definition, ensuring precise data access.
- **[Calculate the Derived Price of Product](https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_the_derived_price_of_product.htm&release=264.0.0&type=5)**  
    Use the discovery procedure and the derived price element in a pricing procedure, to calculate a product’s price from another product or asset.