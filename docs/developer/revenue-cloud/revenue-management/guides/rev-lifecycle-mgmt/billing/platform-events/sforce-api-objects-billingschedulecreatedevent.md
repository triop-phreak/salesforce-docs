---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7c1313f9abddcbe0e9fc61f001890cb6027dba1d094786d3aac633cdeff1562
title: BillingScheduleCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-billingschedulecreatedevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billingschedulecreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bb5e7161e9c62c3003ddd5d12a678fe4fbe79bf922ea1ca45514f29c1515c58
products:
  - Revenue Cloud
---

# BillingScheduleCreatedEvent

Notifies subscribers when the `/commerce/invoicing/billing-schedules/actions/create` request is complete. This object is available in API version 63.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|Yes|
|Flows|Yes|
|Processes|Yes|
|Pub/Sub API|Yes|
|Streaming API (CometD)|Yes|

## Subscription Channel

`/event/billingschedulecreatedevent`.

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Billing is enabled.

-   **[BillSchdCreatedEventDetail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billschdcreatedeventdetail.md)**  


    Contains details about each order item in the `/commerce/invoicing/billing-schedules/actions/create` request and any errors that occurred while processing the request. This object is included in an `BillingScheduleCreatedEvent` message. You can't subscribe to the `BillSchdCreatedEventDetail` platform event directly. This object is available in API version 63.0 and later.


## Fields

### BillingScheduleCreatedEventDetail

-   **Type**: [BillSchdCreatedEventDetail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billschdcreatedeventdetail.md)
-   **Properties**: Nillable
-   **Description**: One `BillingScheduleCreatedEventDetail` entry is created for each order item in the `BillingScheduleCreatedEvent` request. One `BillSchdCreatedEventDetail` entry is created for each error that occurred.

### CorrelationIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Reserved for future use.

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### RequestIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: ID returned in the `CreateBillingScheduleFromOrderItem` response. Use this ID to identify the `BillingScheduleCreatedEvent` for a specific request.

