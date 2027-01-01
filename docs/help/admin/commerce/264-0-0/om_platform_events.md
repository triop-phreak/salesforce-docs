---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f57ecd7f001870eddeacdd25594a9f01789b5a9af09c176dd8da105ed9df0296
title: Platform Events for Order Management Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_platform_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_platform_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3648c7fd1b3c2f339535dd771e26c2a41202e22d987d900f7112876350001fac
description: Order Management includes platform events that provide order-related notifications.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Platform Events for Order Management Objects

Order Management includes platform events that provide order-related notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can use them platform events with custom events and other methods to initiate your processes and flows.

- Fulfillment Order Item Quantity Changed Event (FulfillOrdItemQtyChgEvent)—The quantity of a fulfillment order product has changed.
- Fulfillment Order Status Changed Event (FOStatusChangedEvent)—The status of a fulfillment order has changed.
- Order Summary Created Event (OrderSummaryCreatedEvent)—An order summary has been created.
- Order Summary Status Changed Event (OrderSumStatusChangedEvent)—The status of an order summary has changed.
- Pending Order Summary (PendingOrdSumProcEvent)—The PendingOrderSummary object was converted into an ObjectSummary object. For High Scale Orders only.
- Process Exception Event (ProcessExceptionEvent)—A problem has occurred that warrants a process exception. This event triggers the default Create Process Exception flow.