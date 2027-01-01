---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01dcc51402291bcdc5da727385652cc48dfad02e6b5ba1008a4faa9343f72289
title: Reservation Tracking in Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_track_reservation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_track_reservation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 557fe8d582c5fbdb40e0ee1935dac496725f80250060df6f8e0f4f5c99712f70
description: Reservation tracking simplifies the process of monitoring all reservation-related activities, from the moment that inventory is placed in a cart through fulfillment or cancellation. Each reservation has a unique ID that’s used to track actions associated with the reservation as it progresses through the fulfillment process.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Reservation Tracking in Omnichannel Inventory

Reservation tracking simplifies the process of monitoring all reservation-related activities, from the moment that inventory is placed in a cart through fulfillment or cancellation. Each reservation has a unique ID that’s used to track actions associated with the reservation as it progresses through the fulfillment process.

Reservation tracking provides more visibility for merchants and enhances research and troubleshooting efforts across the fulfillment lifecycle. Omnichannel Inventory, Salesforce Order Management, and third-party platforms use the reservation ID to monitor changes to reservations and to reconcile orders. You can add the reservation ID to endpoint calls for transfer, fulfillment, and cancellation calls to Omnichannel Inventory.

Multiple reservation IDs per order aren’t supported. For example, you can’t use reservation tracking with order on behalf of, even exchanges, reshipping, and adding items.

To use this feature, customize the Salesforce Order Management fulfillment flows with the Reservation ID field.

- **[Omnichannel Inventory Reservation Lifecycle](https://help.salesforce.com/s/articleView?id=commerce.inv_res_tracking_lifecycle.htm&release=264.0.0&type=5)**  
    When an item is added to a cart, an inventory reservation is created and assigned an ID. All subsequent actions for the reservation, such as cancel, unreserve, transfer, and fulfill, generate events that are grouped under the reservation ID. You can review which reservations have completed their lifecycle and which haven’t.
- **[Reservation Tracking with B2C Commerce and Salesforce Order Management](https://help.salesforce.com/s/articleView?id=commerce.inv_res_tracking_with_b2c_om.htm&release=264.0.0&type=5)**  
    To provide an end-to-end ecommerce experience for shoppers and use reservation tracking, integrate Omnichannel Inventory with both B2C Commerce and Salesforce Order Management. You can also integrate with B2C Commerce and other third-party management applications.
- **[Modify Order Management Flows to Include Reservation Tracking](https://help.salesforce.com/s/articleView?id=commerce.inv_res_tracking_modify_flows.htm&release=264.0.0&type=5)**  
    The Salesforce Omnichannel Inventory flows perform routing, cancellation, and fulfillment, which are all transactions available in the reservation lifecycle after a reservation has been created. Add the reservation ID to each flow as needed.

#### See Also

- [Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory.htm&release=264.0.0&type=5 "Omnichannel Inventory is a scalable inventory solution that delivers near real-time inventory availability at the location level across all your fulfillment channels.")
- [B2C Commerce API Reference](https://developer.salesforce.com/docs/commerce/commerce-api/references/impex?meta=submitReservationsExport)