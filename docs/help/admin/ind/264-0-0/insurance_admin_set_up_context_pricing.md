---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa83988fbbe12954e5ecb67fce61122a7cc618f980c21f352fea01123a35fe5a
title: Set Up Digital Insurance Context and Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_context_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_context_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0f53b3ad5c9b541cee5ef14210f0bc6112de00f142b380270c3312fa6fc355b
description: Insurance pricing, also called rating, turns product selections, risk attributes, and customer data into traceable premiums.
products:
  - Insurance
release: "264"
---
# Set Up Digital Insurance Context and Pricing

Insurance pricing, also called rating, turns product selections, risk attributes, and customer data into traceable premiums.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions of Industries clouds where Context Service is enabled</td></tr></tbody></table>

Using a visual, no-code framework, Digital Insurance makes it possible to:

- Turn product attributes into rating factors using Decision tables
- Build reusable pricing procedures by using formulas, conditions, and aggregations
- Connect pricing logic to live quoting data using orchestration tools
- Simulate, test, and refine pricing without writing code

Pricing calculations are powered by customer data and other context managed by the Context Service.

The platform can perform accurate price configurations based on customer data, including sales history, actions taken with the company, and payment records.

- **[Set Up the Context Service for Digital Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_insurance_context.htm&release=264.0.0&type=5)**  
    Simplify the sharing and consumption of business application data using Context Service. Acting as a generic module, Context Service forms a layer between applications and procedures, enabling easy retrieval and use of data across various industry clouds at every step of the process.
- **[Add Price Book Entries for Digital Insurance Products](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_add_price_book_entries.htm&release=264.0.0&type=5)**  
    Add your products to a price book.
- **[Create Product Selling Model Options](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_product_selling_model_options.htm&release=264.0.0&type=5)**  
    To define how you sell products, create product selling model options at the product level.
- **[Set Price Impacting Attributes for Digital Insurance Products](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_price_impacting_attributes.htm&release=264.0.0&type=5)**  
    To simplify the quoting process, choose which attributes affect the prices of your products.
- **[Create Decision Tables for Digital Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_decision_matrices.htm&release=264.0.0&type=5)**  
    To define Insurance pricing data and strategies, create decision tables.
- **[Set the Pricing Recipe for Digital Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_pricing_recipe.htm&release=264.0.0&type=5)**  
    To create and manage detailed pricing strategies, set the pricing recipe.
- **[Modify the Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_price_adjustment_matrix.htm&release=264.0.0&type=5)**  
    To account for different products, different territories, and other factors, modify your price adjustment matrix. Use this information to set discounts and other price adjustments.
- **[Define the Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_default_pricing_procedure.htm&release=264.0.0&type=5)**  
    Pricing procedures use preconfigured pricing policies to calculate discounts and the final net price for your products. To perform pricing calculations, you must add pricing elements and call the appropriate lookup tables.
- **[Set Up Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_salesforce_pricing.htm&release=264.0.0&type=5)**  
    Before you use Salesforce Pricing, create your basic pricing data by setting up a default pricing recipe and pricing procedure, and sync pricing data. To gain insights into the pricing calculations performed, enable price waterfall.