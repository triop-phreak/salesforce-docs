---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 037f51bc1ccedb035f49de8f043a5ae5a921b5961b42921f20e41cfc51274eb1
title: Prerequisites to Build Discovery and Derived Price Pricing Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_get_ready_to_calculate_the_derived_price.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_calculate_the_derived_price.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1409dee296dabe752a94a240ff0e994ab530255b66270fbd8b1dff580d701b5
description: Before you begin creating discovery procedures to locate pricing data for your products and assets, or to calculate a product’s derived price, ensure you have completed the following prerequisites. A fundamental understanding of these concepts is crucial for the successful implementation and operation of your pricing strategies.
products:
  - Revenue Cloud
release: "264"
---
# Prerequisites to Build Discovery and Derived Price Pricing Procedures

Before you begin creating discovery procedures to locate pricing data for your products and assets, or to calculate a product’s derived price, ensure you have completed the following prerequisites. A fundamental understanding of these concepts is crucial for the successful implementation and operation of your pricing strategies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

- Since you're gathering data from pricing sources (products, assets, quotes), it's necessary to designate your products as both source products and derived products.
    
    - A **source product** is the product from which the price is derived. This product must be added as a price book entry with a list price to a price book.
    - A **derived product** is the product for which the price is being calculated. This product must also be added as a price book entry, but its list price must be set to 0. The Derived Price feature will then determine its actual price.
    
    ![Derived Product Price Book Entry](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_derived_product_pbe.png)
- You must create a derived price record where you set up the rules and formulas for calculating a product's price. Think of it as the master plan for figuring out a derived price.
- When creating a discovery procedure, the Usage Type must be set to **Pricing Discovery**. Pricing Discovery identifies and writes pricing data into a context definition using context nodes populated by the pricing discovery function.
- Ensure that the same context definition is used in both your discovery procedure and the pricing procedure to calculate a product’s derived price.
- If you're locating products in a discovery procedure, use the **Derived Price Entries** decision table within the Fetch Pricing Rules element in the discovery procedure.
- If you’re locating assets, use the **Asset Action Source Entries V2** decision table within the Asset Discovery element in the discovery procedure.
    
    When you clone or modify the Default Discovery Procedure for use, you’ll need to ensure that you change the decision table to **Asset Action Source Entries V2** and map the new variables.
    
    You can also clone a pricing discovery procedure from the **Salesforce Pricing Discovery Procedure** expression set template.
- When you use the List Price element in a pricing procedure to fetch your products, you must use the **Price Book Entries V2** decision table or your custom decision table. This decision table was built primarily for derived pricing scenarios.
- When you use both discovery procedures and a pricing procedure to calculate the derived price of a product, you must add the **Assetize Order** permission set to refresh all the decision tables used.
- The Derived Price element can't be used in a pricing procedure that includes the Promotion Execution, Price Propagation, or the Discount Distribution Service elements.
- Contract item prices don't apply to derived products. Even if a contract item price exists for a derived product, Salesforce Pricing calculates its price using the derived price formula instead.