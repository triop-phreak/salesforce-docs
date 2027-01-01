---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc2416921d6f2bd71b44bfd6a56e8ff3a97ca195423539aab5927751cad1430
title: Manual Salesforce Tax Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_salesforce_tax_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_salesforce_tax_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07ecfa63a4fba0b22fc7a216031db5ca4c4427506ae2909ec327df9ab67b8fc4
description: You can set up taxes for your B2B store by using the manual Salesforce tax solution. The manual tax solution is available only with a custom checkout configuration. Configure tax rates and tax treatments and assign them to the store’s tax policy.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Manual Salesforce Tax Solution

You can set up taxes for your B2B store by using the manual Salesforce tax solution. The manual tax solution is available only with a custom checkout configuration. Configure tax rates and tax treatments and assign them to the store’s tax policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Here are the high-level steps to set up the manual Salesforce tax solution:

- [Show tabs for the manual Salesforce tax solution](https://help.salesforce.com/s/articleView?id=commerce.comm_tax_objects_visible.htm&language=en_US).
- [Create geo countries](https://help.salesforce.com/s/articleView?id=commerce.comm_create_geocountries.htm&language=en_US).
- [Create geo states](https://help.salesforce.com/s/articleView?id=commerce.comm_create_geostates.htm&language=en_US).
- [Assign tax policies to products](https://help.salesforce.com/s/articleView?id=commerce.comm_tax_assigntaxpolicytoproduct.htm&language=en_US).
- [Configure tax rates and treatments](https://help.salesforce.com/s/articleView?id=commerce.comm_config_tax_rates_treatments.htm&language=en_US).
- [Set the default tax treatment](https://help.salesforce.com/s/articleView?id=commerce.comm_default_tax_treatment.htm&language=en_US).
- (Optional) [Make taxing and promotion adjustments](https://help.salesforce.com/s/articleView?id=commerce.comm_tax_with_adjustments.htm&language=en_US).

If you're a Japanese customer, then see [Salesforce Commerce Tax API](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-tax-apis.html) to support Japanese Consumption Tax (JCT) in your B2B store.

- **[About the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_what_is_tax_solution.htm&release=264.0.0&type=5)**  
    The manual Salesforce tax solution is a built-in service that calculates taxes for B2B stores that use gross taxation—taxes are included in the product price. The manual Salesforce tax solution supports tax percentage calculations at the country, state, and province level. The manual solution is appropriate if you have a simple gross tax situation. In any case, consult with a tax expert when setting up taxes for your store.
- **[Show Tabs for Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_tax_objects_visible.htm&release=264.0.0&type=5)**  
    If you’re using a Salesforce org provisioned with B2B Commerce before the Winter ’23 release, make the tax-related entities visible for your B2B store.
- **[Create Geo Countries for the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_create_geocountries.htm&release=264.0.0&type=5)**  
    When you configure the manual Salesforce tax solution for a B2B store, you assign a geo country to a tax rate to specify which country the tax rate applies to. Create a geo country for every country where you want to specify a tax rate. The geo country is the country to which a product is shipped, not from where the order was placed.
- **[Create Geo States for the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_create_geostates.htm&release=264.0.0&type=5)**  
    When you configure the manual Salesforce tax solution for a B2B store, you assign a geo state to a tax rate to specify which state or province the tax rate applies to. Create a geo state for each state and province that you want to specify a tax rate for. The geo state is the state or province to which a product is shipped, not from where the order was placed.
- **[Create a Tax Engine](https://help.salesforce.com/s/articleView?id=commerce.comm_createtaxengine.htm&release=264.0.0&type=5)**  
    A tax engine calculates tax rates for cart items based on specified geographic and regulatory rules. Set up a tax engine if you're using simple gross tax. When you configure the manual Salesforce tax solution in B2B Commerce, set up a tax engine record using your tax provider's name, mailing address, seller code, Apex adapter name, and credentials.
- **[Create a Tax Policy](https://help.salesforce.com/s/articleView?id=commerce.comm_createtaxpolicy.htm&release=264.0.0&type=5)**  
    A tax policy determines how taxes are calculated and applied to products during checkout. When you configure the manual Salesforce tax solution in your B2B store, create a tax policy for each product type, so that the correct taxes can be applied when buyers check out their cart. A tax policy must be associated with a tax treatment.
- **[Create a Tax Treatment](https://help.salesforce.com/s/articleView?id=commerce.comm_createtaxtreatment.htm&release=264.0.0&type=5)**  
    A tax treatment defines how taxes are calculated for a specific item through the product's tax code. When you configure the manual Salesforce tax solution in B2B Commerce, create a tax treatment.
- **[Assign a Tax Policy with the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_tax_policy.htm&release=264.0.0&type=5)**  
    When you set up the manual Salesforce tax solution, assign a tax policy to your B2B store.
- **[Configure Tax Rates](https://help.salesforce.com/s/articleView?id=commerce.comm_config_tax_rates_treatments.htm&release=264.0.0&type=5)**  
    When you configure the manual Salesforce tax solution for B2B Commerce, you configure tax rates and tax treatments. A tax rate specifies the percentage at which a product is taxed and the country, state, or province where that rate applies. A tax treatment maps the tax rate to products. A tax policy includes all the tax treatments for your store’s products.
- **[Taxing and Promotion Adjustments with the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_tax_with_adjustments.htm&release=264.0.0&type=5)**  
    Items that are part of a promotion or tier adjustment in a B2B store configured with the manual Salesforce tax solution are taxed after the promotion amount is subtracted from the product price. The tax is calculated on the adjusted amount.