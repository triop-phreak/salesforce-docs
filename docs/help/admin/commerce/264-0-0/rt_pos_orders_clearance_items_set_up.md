---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8489001a74fe1ad20cb424ef001240c9a57c6b2d165cff476d8e67ab22cbba21
title: Set Up Clearance Items in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_clearance_items_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_clearance_items_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a7716ebde8407cc1389923603131f9d8c448d8eab04cc83c3cbb125ff8d8c9d
description: Clearance items are items in a store that are sold at a discounted price. They can be enabled by flagging certain variants of a product in your store's inventory feed. IItems like display models or floor models are examples of clearance items. License plating, or unique identification, of clearance items will be performed based on their serial numbers.
products:
  - Commerce
release: "264"
---
# Set Up Clearance Items in Point of Sale

Clearance items are items in a store that are sold at a discounted price. They can be enabled by flagging certain variants of a product in your store's inventory feed. IItems like display models or floor models are examples of clearance items. License plating, or unique identification, of clearance items will be performed based on their serial numbers.

In summary, this feature allows you to:

- Configure clearance items into the POS.
- Search clearance items based on their serial number.
- Show special instructions, like damaged or display models, about a clearance item during checkout.
- Show the location within the store of a selected clearance item.
- Sell the clearance items at a discounted price.

POS Build, Platform Support, and Technical Prerequisites:

- Modern POS App build: 5.8.1 or later
- Platform Support: iPhone
- Offline Support: No
- Technical Prerequisites:
    - Store inventory feed with these attributes that are required for clearance item processing.
        - **serial\_numbers** - Pipe-delimited serial numbers corresponding to the variants of product to be flagged as a clearance item.
        - **serial\_number\_based\_prices** - Pipe-delimited prices corresponding to the variants of product to be flagged as a clearance item.
        - **product\_locations\_within\_store** - Pipe-delimited locations, like aisle or floor, corresponding to the variants of product to be flagged as a clearance item.
        - **clearance\_instruction\_texts** - Pipe-delimited special instructions corresponding to the variants of product to be flagged as a clearance item.
    - Use either the full store inventory feed or the delta store inventory feed to upload the clearance items. Use the delta feed to upload only the clearance items. This way, you can upload regular store inventory using the regular full feed, and the delta feed specific to clearance items can be uploaded later.
    - Refer to [Store Inventory Feed Specification](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_inv_price.htm&release=264.0.0&type=5 "The Point of Sale store inventory feed is used for the Find-In-Store feature. On the PDP, a user can opt to see if a product is available in a nearby store.") for more details on the feed file.
    - Feed File Snippet:
        
        ![See the feed file for attributes that are required for clearance item processing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_clearance_items_feed_file.jpg)

## Enable App Settings

Add one of these options to invoke the popup that allows you to add clearance items to a cart.

1. **Deeplink** | **Products** | **Scan Clearance Product**: provides a deeplink to scan the clearance items.

1. **PDP V2** | **PDP Components** | **Clearance**: provides the list of clearance options if applicable for a product in PDP.

## Enable Server Settings

1. Go to **Store Management** | **Store Settings**.
2. Turn on the **Enable Store Inventory Tracking** server setting.
3. Turn on the **Has Store Inventory** server setting.

## Clearance Items in Point of Sale Considerations

Review the different ways that you can add clearance items to your cart.

### Add by Deeplink

Clearance items are searchable using the **Products** | **Scan Clearance Product** Deeplink, which will invoke a barcode scanner popup. You can scan items by serial number or by product ID.

### Add by PDP

Clearance options corresponding to a product can also be obtained from the PDP page using the PDP V2 component. From your PDP V2 layout, add a cell and add the component **PDP V2 Component PDP Components** | **Clearance** before saving your layout. The layout cell will result in a cell that you can tap on in your PDP page that will invoke the clearance item popup.

### Checkout

Clearance options for a product can be added to a cart from either a Deeplink or from the PDP page. Both methods will launch a dialog popup that contains a list of clearance items and options corresponding to the product. You can add an item to the cart by tapping **Add To Cart**.

### Checkout Lock

A clearance item can't be added to a cart if it's been added to a cart by another store associate. This restriction is in place to avoid the scenario of the same item being sold by two different store associates.

The restriction can be removed if any of these conditions are met:

- The item is deleted from the cart.
- The cart with the clearance item has remained idle for more than 30 minutes.
- Completion of the sale.
- If for any reason the sale transaction failed.

### Known Issues & Restrictions

A clearance item can't be added to a cart if it's been added to a cart by another store associate. See Checkout Lock for more information on these restrictions.