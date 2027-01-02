---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 463d0ef1e9a412145f8ea338fbacfb278f2f39845e70cd3bf93759f98df66b32
title: SalesTrxnDecompositionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/events/sforce-api-objects-salestrxndecompositionevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-salestrxndecompositionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b7da3f103594439b1b3318afa725d9853297f1b0fae92e77af343340a437e3d
products:
  - Revenue Cloud
---

# SalesTrxnDecompositionEvent

Notifies when the decomposition process status changes. This object is available in API version 66.0 and later.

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

### ErrorCode

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The error code returned for a decomposition process failure.

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### SalesTransactionIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The sales transaction being decomposed.

### Status

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The status of the decomposition process.

