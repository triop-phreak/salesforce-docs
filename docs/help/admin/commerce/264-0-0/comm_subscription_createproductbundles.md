---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3346608e909557d5c84d862cfd9e245037fe2f8acb66eaf95bc23b272a4af5f
title: Create Subscription Product Bundles in Your B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscription_createproductbundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscription_createproductbundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f43d97aa32efd1e8d35c6d529cd84b05685fbc322be31185ae565016f5cf1028
description: Bundle related digital subscription products together as a single SKU. Specify a parent product for the bundle, and add child products to the bundle. Also specify the price of the bundle. At present, you can bundle only digital subscription products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Subscription Product Bundles in Your B2B Commerce Store

Bundle related digital subscription products together as a single SKU. Specify a parent product for the bundle, and add child products to the bundle. Also specify the price of the bundle. At present, you can bundle only digital subscription products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This task assumes that you’ve enabled Salesforce Pricing for B2B Stores and Subscriptions for your org, and configured your price book and product pages to support subscriptions. See [Enable Salesforce Pricing and Subscriptions in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_subscription_enableSalesforcePricing.htm&language=en_US) and [Configure Commerce Pages to Support Subscriptions](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_configure_pages.htm&language=en_US).

For example, you can create the bundle Acme Media One - Family, which includes Acme TV, Acme Music, and Acme Arcade. In this example, Acme One - Family is the parent product, and the other subscription products are the child products. You can set the price of the bundle at the parent level. The prices of the individual child products in the bundle don't need to add up to the total price of the bundle.

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Merchandising** | **Products**.
3. From the Product Workspace dropdown menu, select **New Product Bundle or Set**.
4. For Product Type, select **Bundle**.
5. Enter the product details.
    1. Name the product bundle.
    2. (Optional) Select the product family that the product bundle belongs to.
    3. Enter a product SKU.
    4. To make the subscription bundle available in your store, select **Active**.
    5. (Optional) Enter a product code.
    6. (Optional) Enter a product description.
    7. Save your changes.
        
        After you save your changes, you're directed to the new product bundle's record page to configure it.

#### See Also

- [Configure the Subscription Product Bundle](https://help.salesforce.com/s/articleView?id=commerce.comm_subscription_configureproductbundle.htm&language=en_US)