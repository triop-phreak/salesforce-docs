---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09b2bf549660273f0d4e0880c32d00d9ab8bca129b9c3e72e1b9bdf8e515b924
title: FulfillmentSourceChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/events/sforce-api-objects-fulfillmentsourcechangeevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentsourcechangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8848f5249fd53a52db90e17841b3e49b21b1c282d6e4d3af144acb37ec3e791d
products:
  - Revenue Cloud
---

# FulfillmentSourceChangeEvent

Notifies updates to the sources orchestrated by Dynamic Revenue Orchestrator like order product or fulfillment order product. This object is available in API version 66.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|Yes|
|Flows|Yes|
|Processes|No|
|Pub/Sub API|Yes|
|Streaming API (CometD)|Yes|

## Streaming API Subscription Channel

`/event/SalesTrxnDecompositionEvent`.

## Special Access Rules

This object is available in orgs with Revenue Management.

## Event Delivery Allocation Enforced

Yes

## Fields

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### RecordIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The identifier of the source record that has been updated.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

