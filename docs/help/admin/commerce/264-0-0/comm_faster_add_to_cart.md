---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 984f35f06448c8a966455a8b8f5e0a6ef3d607cbd6525a02e8df72207a92875a
title: Improve Product Page Performance in a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_faster_add_to_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_faster_add_to_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 563eb7fb70f98e0652ed0554b5acba7f655430e90349acd5d093fbf69b7e9d1d
description: To speed up the shopping experience in your LWR store, turn on the Faster Add-to-Cart feature. By splitting processing time across Product and Cart pages, Faster Add-to-Cart improves the response time on a Product page when a customer adds an item to their cart. This setting is enabled by default for B2B stores created in Winter ’24 or later and D2C stores created between Winter ’24 and Spring ’25.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Improve Product Page Performance in a B2B Store

To speed up the shopping experience in your LWR store, turn on the Faster Add-to-Cart feature. By splitting processing time across Product and Cart pages, Faster Add-to-Cart improves the response time on a Product page when a customer adds an item to their cart. This setting is enabled by default for B2B stores created in Winter ’24 or later and D2C stores created between Winter ’24 and Spring ’25.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. If you have custom components that use cart APIs, make sure that they don’t rely on an add-to-cart response when returning cart item IDs, cart item prices, or promotions. If they do, change the components before enabling Faster Add-to-Cart.
    
    When Faster Add-to-Cart is enabled, the Cart Badge shows only the total number of items in a cart and not the total number of unique products. Also, for stores created in Spring ’25 or later, inventory checks occur when a shopper tries to add an item to cart or update a cart item's quantity. If the inventory is unavailable, the cart item isn't added or updated, and an error message is displayed to the shopper.
2. In the navigation sidebar, select a store from the Store dropdown.
3. Select **Settings** | **Store**.
4. On the General Settings tab, in the Performance section, enable Faster Add-to-Cart.
    
    ![Faster Add-to-Cart feature toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/faster_add_to_cart_setting.png)
5. To apply the changes, republish your store.

#### See Also

- [Design the Cart Page in a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_cart_customize.htm&release=264.0.0&type=5 "The Cart page is where customers can review their order before checking out in a B2B store. In Experience Builder, you can customize the page to show line item details, total costs, and savings. You can also style the checkout button and add a field for customers to enter coupon codes.")