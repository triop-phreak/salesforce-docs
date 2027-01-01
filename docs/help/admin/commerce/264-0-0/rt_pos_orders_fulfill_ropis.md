---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62292ab5963aab6b2456cce9e649799d3b62be10fbae04ef385103e51fd56372
title: Use Reserve Online, Pick Up In Store (ROPIS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_fulfill_ropis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_ropis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a146255dd640a658d17c288e97208c24de7f4491cda248eb1368e9abb8684b5
description: Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase.
products:
  - Commerce
release: "264"
---
# Use Reserve Online, Pick Up In Store (ROPIS)

Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase.

- Modern POS App Build: 9.6.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: No
- Integration: SFOM, NetSuite, SFCC

Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature allows customers to reserve items online at a nearby store for a product trial before making a purchase. This feature is initiated by eCommerce, while POS initiation is reserved for "Try at Store" orders.

After an online reservation, the store receives an order, and the specified item(s) are allocated and readied for fulfillment, following a process similar to Buy Online Pick Up In Store (BOPIS).

Once the order is received by the store, the items are allocated and an associate packs the items. When the order is ready for pickup, the customer is sent a notification, and they will come to the store to try the items before purchasing.

#### See Also

- [_Salesforce Help:_ Configure Status Indicators for Pickup Orders](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_status_indicators.htm&release=264.0.0&type=5 "To show status indicators for pickup orders in the Salesforce POS, set the threshold in CMS.")
- [_Salesforce Help:_ Configure Wave Picking for Fulfillment Orders in Salesforce POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_wave_picking.htm&release=264.0.0&type=5 "To process up to 10 fulfillment orders in a single picking workflow, add the Picklist Management deep link to a layout in CMS. Wave picking supports pickup orders, shipping orders, and corporate transfers.")

## Configure Deep Links

Managing ROPIS orders on the POS app is done by configuring the below deep links.

1. In CMS, configure a layout and go to the deep link picker modal. ![The CMS shows options for selecting ROPIS deep links.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_deep_link.png)
2. Go to BOPIS / Store Fulfillment and set these deep links:
    1. Store Pickup Order to be Packed
    2. Store Ready to Pickup Order
    3. Store Picked Up Order History
    4. Cancelled / Damaged Store orders

Thit is an example screenshot of the POS app showing the deep links: ![The POS app shows the ROPIS deep links.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_deep_links.png)

## POS Behavior

### Pack Order

When the associate clicks on the Store Pickup Order to be Packed deep link, the app will show the list of orders to be packed. To find a specific order, filter by order number, phone number, first name, or last name. If filtering by first or last name, provide both, as partial matches are not supported.

![The POS app shows the new order option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_1.png)

ROPIS orders are distinguished by their "ROPIS" label, see example below. The store associate can click the Pack button to start packing the order. If the customer cancels the order, the associate can click Cancel instead.

![The POS app shows orders labeled as ROPIS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_2.png)

The next screen displays the details of the order, although similar to BOPIS, ROPIS orders differ in that they are unpaid as noted by the Payment Method. Here, the store associate can enter optionally enter notes. To pack an item, simply toggle it. Items that are not toggled will be removed from the order and be unallocated.

Note: The customer's phone number and email address, if available, will be displayed for only app builds 10.8.1 or greater.

![The POS app shows the display of the customer phone number and email address.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_3.png)

Store associates can add more items to this order by either scanning (barcode icon at top right) or through an item look-up (magnifying glass). Note, adding items can only be done before packing has been completed— it cannot be added after. Added items will move their inventory from Available to Allocated. If an item is mistakingly added, untoggle it.

![The POS app shows the toggle to remove a mistakenly added item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_4.png)

To complete the packing process, tap Save and the order will be updated. The app will send an update to OMS via order SPIs, SFOM, or Netsuite that the item is packed and the customer will be sent a notification for pickup.

![The POS app shows a message indicating that an order has been updated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_5.png)

### Pick Up an Order

When the customer comes to the store to pick up the order, the store associate will click on the Store Ready to Pickup Order order to see the list of orders ready for pickup.

![The POS app orders screen with the ready to be picked up option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_6.png)

As ROPIS orders are not yet paid orders, they can be identified with the label, Unpaid. Orders can be searched by filtering order number, phone number, first name, and/or last name.

![The POS app shows the search options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_7.png)

After locating the order, click Create Cart to go to the cart screen. The ROPIS items will populate the screen. If there are items already in the cart, the ROPIS items will merge with them. The order details, including name, email, and phone, will populate the user profile.

If the customer decides they no longer want the product, they can click Unreserve. This will subtract the item's quantity from the Allocated inventory bucket and move it to the Available bucket. Whether Create Cart or Unreserve is tapped, the ROPIS order status will update to "Picked Up".

![The POS app shows a picked up order complete with customer signature.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_8.png)

Click Create Cart again to add the items to the Saved Cart screen. As the items are not yet paid for, a suspended cart will be created for the order and the inventory will be reverted back to Available. The store associate who packs the items will be attributed to the items in the initial cart. The store associate can choose to either create a quote for the customer or resume. Once the cart is resumed, the checkout flow will be initiated.

![The POS app shows items in the saved cart screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_9.png)

### Picked Orders

Once the order is picked up and paid for by the customer, the order can always be viewed using the Store Picked Up Order History deep link.

![The POS app highlighting an example of the picked up order history deep link option in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_10.png)

### Order History

The order can also be viewed on the Order History screen.

Note: The customer's phone number and email address, if available, will be displayed for only app builds 10.8.1 or greater.

![The POS app shows the order history screen with an example of an order showing the customer phone number and email address.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_order_history.png)

## Reporting

### Transaction Logs (TLogs)

ROPIS orders are recorded using [https://help.salesforce.com/s/articleView?id=commerce.rt\_adv\_config\_export\_tlog.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_tlog.htm&language=en_US) with specific attributes:

- Order Level - OrderType - ONLINE\_RESERVE: At the order level, ROPIS orders are categorized as "ONLINE\_RESERVE." This classification distinguishes them as orders placed online for in-store pickup.
- Item Level - FulfillmentSubType - TRY\_AT\_STORE: At the item level, each individual product within an ROPIS order is tagged with a "FulfillmentSubType" of "TRY\_AT\_STORE." This detail indicates that customers have the opportunity to try out these items in the store before making a final purchase decision.