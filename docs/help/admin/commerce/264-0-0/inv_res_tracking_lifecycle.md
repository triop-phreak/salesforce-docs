---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3faa5084662d0ec72d113da792cf7246fac164dfe0798a3a5fe62d88be84c89
title: Omnichannel Inventory Reservation Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_res_tracking_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_res_tracking_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a8105a1b0e40c79af4ffe5b949d467ac778d9bd595a7be391963fce76ff3200
description: When an item is added to a cart, an inventory reservation is created and assigned an ID. All subsequent actions for the reservation, such as cancel, unreserve, transfer, and fulfill, generate events that are grouped under the reservation ID. You can review which reservations have completed their lifecycle and which haven’t.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Omnichannel Inventory Reservation Lifecycle

When an item is added to a cart, an inventory reservation is created and assigned an ID. All subsequent actions for the reservation, such as cancel, unreserve, transfer, and fulfill, generate events that are grouped under the reservation ID. You can review which reservations have completed their lifecycle and which haven’t.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Multiple reservation IDs per order aren’t supported. For example, you can’t use reservation tracking with order on behalf of, even exchanges, reshipping, and adding items.

In this example, each action creates an event that is tracked with the associated reservation ID.

- Reservation 1 was created, transferred, and fulfilled.
- Reservation 2 was created, transferred, and canceled.
- Reservation 3 is created and then unreserved.

![Omnichannel Inventory reservation lifecycle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/inv_omnichannel_inventory/images/res_tracking_lifecycle.png)

#### See Also

- [Reservation Tracking in Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_track_reservation.htm&release=264.0.0&type=5 "Reservation tracking simplifies the process of monitoring all reservation-related activities, from the moment that inventory is placed in a cart through fulfillment or cancellation. Each reservation has a unique ID that’s used to track actions associated with the reservation as it progresses through the fulfillment process.")