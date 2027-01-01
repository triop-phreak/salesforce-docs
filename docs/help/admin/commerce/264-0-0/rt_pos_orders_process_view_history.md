---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c26b86db9921dbb6e5156f0783e63d7cc7e80543d3d91d8ba232a07333025805
title: View Order History on POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_process_view_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_view_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1028d67144b0798ad68492701c95140c29ea91674c5353a8f0c28af1dfb4b073
description: The POS app allows store associates to query the order history to list orders. Store associates may choose from several filters to narrow down the search. This screen may be accessed through a deep link. This article will go over the configuration needed to implement this feature as well as an overview of the app flow.
products:
  - Commerce
release: "264"
---
# View Order History on POS App

The POS app allows store associates to query the order history to list orders. Store associates may choose from several filters to narrow down the search. This screen may be accessed through a deep link. This article will go over the configuration needed to implement this feature as well as an overview of the app flow.

Order History Layout provides the flexibility to design the order history screen as per the merchant’s requirement. The layout can be configured with the default filters for search results and also have additional manual lookup filters using the deep links that are newly added in CMS as a part of this requirement.

## Create Order History Layout

The order history layout can be configured with the desired filter deep links and a result view to see the order history results. This can be accessed and configured in CMS by going to **Layouts** | **Layout Pages** | **Add Blank Layout.**.

### Order History Layout Components in CMS

Below are the new CMS elements added to achieve the same.

1. Additional filter parameters to existing Order History deep link: These filters will restrict the POS app to show the orders specific to the store ID configured in the order history deep link. In case a Store ID parameter is set, this will be the default in the searches and will not be editable. Otherwise, the parameter will default to the store associate's current store and will be editable. ![The CMS shows settings for selecting a deep link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_select_a_deep_link.png)
2. New deep links for Order History layout
    1. Order history search by customer
    2. Order history search by filters
    3. Order history search by receipt
    4. Order history search by credit Card
3. Order search results view: The results view displays the search results filtered by criteria given using any of the above deep links. It can be seen under Cell Content on the Layout Edit page. ![The CMS shows the layout editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_layout_editor.png)

## Assign Order History Layout

Once the layout has been created, assign it to an app config.

1. In CMS, go to **Apps** | **All**.
2. Edit the app config that will have the new layout displayed.
3. Go to **UI** | **Search Layouts**.
4. Under Order Search Layout, select the created layout. ![The CMS feature for searching for a layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_search_layout.png)

## POS Behavior

Get details of the app UI that corresponds to each of the deep links. The app presents the UI as interstitials in the Order History layout.

### Order History Search by Customer

![The POS app shows the Order History Search by Customer interstitial.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_1.png)

### Order History Search by Filters

![The POS app shows the Order History Search by Filters interstitial.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_2.png)

### Order History Search by Receipt

If the merchant supports manual receipt (applicable for the Portugal region with fiscalization), the app will show the below receipt search screen.

This UI will show up if the app user is in Portugal and the fiscalization ('fiscalizationEnabled') CMS flag is on.

![The POS app shows Order History Search by Receipt in interstitial for Portugal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_3.png)

For other customers without the manual receipt feature, the below screen is shown for receipt-based search.

![The POS app shows the Order History Search by Receipt interstitial when using the manual receipt feature.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_4.png)

### Order History Search by Credit Card

![The POS app shows the Order History Search by Credit Card interstitial.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_5.png)

### Order Search Results View

The results view displays the search results filtered by the input criteria provided in the above screens.

![The POS app shows the Order Search Results View interstitial.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_6.png)

By default, the app will fetch the current store's orders for the day and display them. If a Store ID parameter is set to the deep link, it will show the orders for that store instead. If no orders have been placed for the day, then the app will display a message indicating so.

### Order History Details

You can tap an order in the Order History to view additional details such as the order date, order status, order number, item description, applied discounts, etc.

![The POS app shows the Order History Details interstitial.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_7.png)

### Modify Order

If the edit order function is [enabled](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_edit.htm&release=264.0.0&type=5 "With the POS app, you can change an order after it's placed but before it's fulfilled. Update quantities, remove items, or apply discounts to meet your customers' changing needs. Quickly adapt to requests and ensure order accuracy, leading to increased customer satisfaction and efficient service."), on the Order History Details screen, you can modify unfulfilled orders or apply appeasements. To do so, tap More Options at the bottom of the screen, then select Modify Order.

![The POS app shows the Modify Order interstitial.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_8.JPG)

For more information on the supported functionality for editing orders and providing appeasement, refer to [Supported Functionalities by Edit Order Types](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_supported_edit_order_types.htm&release=264.0.0&type=5 "POS app supports order edits and appeasements, each with its own set of functionalities. This table outlines the supported features for each type of order edit.").

## Start Return

For app builds 10.5.1 and later, you can initiate a [return or exchange](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale.") process for an order on the Order History Details screen. If the edit order function is disabled, tap Start Return at the bottom of the screen. If the edit order function is [enabled](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_edit.htm&release=264.0.0&type=5 "With the POS app, you can change an order after it's placed but before it's fulfilled. Update quantities, remove items, or apply discounts to meet your customers' changing needs. Quickly adapt to requests and ensure order accuracy, leading to increased customer satisfaction and efficient service."), tap More Options at the bottom of the screen, and then select Modify Order.

![The POS app shows an order item and highlights the start a return option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_9.png)

If the edit order function is enabled, tap More Options at the bottom of the screen, and then select Modify Order.

![The POS app shows an interstitial providing options for actions on an order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_view_history_pos_10.png)

## Known Issues and Restrictions

- The only allowed tenders for filtering are Credit Card, Cash, and Gift Card. Orders cannot be filtered by Afterpay, Check, Finance, ACH, Miscellaneous, Apple Pay, Store Credit, Cash On Delivery, Card On Delivery, Paypal, Order Credit, Pay By Link, or Rewards.
- The allowed statuses for filtering are Canceled, Completed, Partially Refunded, Partially Exchanged, Returned, and Exchanged. They cannot be filtered by Pick, Ship, Pack, Ready, Shipped, Delivered, Damaged, Unavailable, Store Pickup, Store Fulfillment, Others, Partially shipped, Recreated, Returned Without Receipt, Failed, Fulfilled, or Pending.
- Item list in an order is sorted by the orderItemId.
- If a tender amount doesn’t appear on the Order History Details page, verify the number of tenders configured for the app. When there's exactly one tender, the app intentionally omits the amount.