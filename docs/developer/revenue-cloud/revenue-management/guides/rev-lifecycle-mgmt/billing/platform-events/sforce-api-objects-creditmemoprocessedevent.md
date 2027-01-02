---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d09c970ca4cb93852fe5acad02e8bf548f1d5b9a6417a2fe3319f1728756e00
title: CreditMemoProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-creditmemoprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-creditmemoprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43724136bccbc76d078ab3fe9ea429ad5b57b9bb9a0d7a2aebf828efb55105dd
products:
  - Revenue Cloud
---

# CreditMemoProcessedEvent

Represents the notification to the customers after the process initiated by the `/commerce/invoicing/credit-memos` request is complete. This object is available in API version 62.0 and later.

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

`/event/CreditMemoProcessedEvent`.

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Billing is enabled.

## Fields

### CorrelationIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Reserved for future use.

### CrMemoProcessErrDtlEvents

-   **Type**: [CrMemoProcessErrDtlEvent[]](sforce-api-objects-crmemoprocesserrdtlevent.md)
-   **Properties**: Nillable
-   **Description**: A compilation of error messages and error codes for a failed request. See the `ErrorDetails` field for error messages and error codes.

### CreditMemoId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The credit memo created as the result of a successful request.

This field is a relationship field.

-   **Relationship Name**: CreditMemo
-   **Refers To**: CreditMemo

### ErrorDetails

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: If the request fails, this field shows error messages, error codes, and the ID of the record on which the errors occurred.

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### IsSuccess

-   **Type**: boolean
-   **Properties**: Defaulted on create
-   **Description**: Required. Indicates whether the request was successful (`true`) or not (`false`).

The default value is `false`.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that’s populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### RequestIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: The unique ID returned in the response. Use this ID to identify the event for a specific request.

