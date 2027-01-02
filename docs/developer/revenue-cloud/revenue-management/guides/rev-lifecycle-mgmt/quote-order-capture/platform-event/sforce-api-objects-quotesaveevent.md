---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e35fc9ecba7a2d94cc78bc449bc3a16ff5e83951e36643efceb8ab62c598eac9
title: QuoteSaveEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/platform-event/sforce-api-objects-quotesaveevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotesaveevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b6d26e9eea1eb13bd9b060a591e55a4951283f062cc0f28ffe752f08ebee49f
products:
  - Revenue Cloud
---

# QuoteSaveEvent

Notifies subscribers that the process started by the Place Quote or Place Sales Transaction API request is complete. If the process is successful, use this event to learn about the updated quote. If the request isn't successful, use this event to learn about the errors and how to fix them. This object is available in API version 60.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|Yes|
|Flows|Yes|
|Processes|Yes|
|Streaming API (CometD)|Yes|

## Streaming API Subscription Channel

`/event/QuoteSaveEvent`

## Special Access Rules

This object is available in orgs with Subscription Management or Revenue Management.

## Fields

### CorrelationIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Reserved for future use.

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### HasErrors

-   **Type**: boolean
-   **Properties**: Defaulted on create
-   **Description**: The default value is `false`. Possible values are `false` or `true`.

### QuoteId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The ID of the quote associated with this event. This field is a relationship field.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### RequestIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: ID of the request that triggered the event.

