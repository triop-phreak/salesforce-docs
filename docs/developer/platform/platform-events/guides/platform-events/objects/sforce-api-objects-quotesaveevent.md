---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53a4b6c4e313ee16474b06c4eb2af0046a5d06de6c5ca9a86f9c4487fd0d84a6
title: QuoteSaveEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-quotesaveevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-quotesaveevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1914b1798f68e0f4a3642f2e1d6dbab5248d3da5095df05a44ed85e6e8b053
products:
  - Salesforce Platform
---

# QuoteSaveEvent

Notifies subscribers that the process started by the `/actions/standard/quotesaveevent` request is complete. If the process is successful, use this event to learn about the updated quote. If the request isn't successful, use this event to learn about the errors and how to fix them. This object is available in API version 58.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/QuoteSaveEvent`

## Special Access Rules

This object is available when Revenue Cloud is enabled.

## Fields

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `QuoteId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the quote associated with this event. This field is a relationship field.

**Relationship Name:** Quote

**Relationship Type:** Lookup

**Refers To:** Quote

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID returned in the `/quotesaveevent` response. Use this ID to identify the event for the specific request.

### `Status`

**Type:** picklist

**Properties:** Defaulted on create, Nillable, Restricted picklist

**Description:** The default value is `NotStarted`. Possible values are:

-   `CompletedWithPricing`
-   `CompletedWithTax`
-   `CompletedWithoutPricing`
-   `NotStarted`
-   `PriceCalculationFailed`
-   `PriceCalculationInProgress`
-   `PriceCalculationQueued`
-   `SaveFailedOrIncomplete`
-   `Saving`
-   `TaxCalculationFailed`
-   `TaxCalculationInProgress`
-   `TaxCalculationSuccess`
-   `TaxCalculationWaiting`

