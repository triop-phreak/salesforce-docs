---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5732c5026b70473d9b233fb6d36dbe43011e8928926d03d69827f87f49463bd7
title: Add Shipping Weight Options to a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_shipping_weight_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_shipping_weight_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b031c4fbb475d2e832c8f0d1ecdde30be592160ebe6a5fa7ba5904e67a19a31
description: If you set up shipping rates based on weight, you can add fields to the product page to enter weight for individual products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Shipping Weight Options to a B2B Store

If you set up shipping rates based on weight, you can add fields to the product page to enter weight for individual products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To offer weight-based shipping prices that are supported by a native shipping calculator in a store created before the Winter ’25 release, enable the Cart Calculator API. For stores created in Winter ’25 or later, the Cart Calculator API is enabled by default. See [Enable and Disable the Cart Calculate API for a Webstore](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html).

1. In the navigation sidebar, select a store from the Store dropdown.
2. At the top of the page, click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/gear.png) and select **Setup**.
3. From Object Manager, select **Product**.
4. Click **Page Layouts**, and then select **Commerce Product Layout**.
5. In the Fields section, drag the Shipping Weight and Shipping Weight Unit of Measure fields to the Product Detail section.
    
    ![Adding shipping weight fields to the Product Detail section of the Commerce Product Layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_shipping_weight_fields_product.png)
6. Save your changes.

#### See Also

- [Add a Product to a B2B Commerce Store from the Workspace](https://help.salesforce.com/s/articleView?id=commerce.comm_products_create.htm&release=264.0.0&type=5 "Add a product to up to five categories. The product can include variations such as color and size. You can also add digital products, which can be excluded from shipping calculations.")
- [Manage Shipping Zones and Rates for a B2B or D2C Store](https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&language=en_US)