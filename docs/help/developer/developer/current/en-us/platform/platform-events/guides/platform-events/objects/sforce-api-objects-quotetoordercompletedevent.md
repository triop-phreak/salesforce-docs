---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8bf617c7267e4845c03710e1e076d99744d91aa75a82e664552e51c3126d7a0
title: QuoteToOrderCompletedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-quotetoordercompletedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-quotetoordercompletedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4deb9d9533e249d8da610784acab5951638cdd95eade686dab544f4820e1617
products:
  - Salesforce Platform
---

# QuoteToOrderCompletedEvent

Notifies subscribers when the `/actions/standard/createOrderFromQuote` REST request is complete. If the request is successful, use this event to learn about the Order record. If the request isn’t successful, use this event to learn about the errors associated with the request. This object is available in API version 56.0 and later.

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

`/event/QuoteToOrderCompletedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available with Revenue Cloud.

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`CorrelationIdentifier`|string|Nillable|Reserved for future use.|
|`EventUuid`|string|Nillable|A universally unique identifier (UUID) that identifies a platform event message.|
|`HasErrors`|boolean|Defaulted on create|Contains `true` if errors occurred during the process; otherwise `false`. The default value is `false`.|
|`OrderId`|string|Nillable|The ID of the order created from the quote. If the process failed, this field is null.|
|`OrderNumber`|string|Nillable|The user-friendly, unique number assigned to the order created from the quote.|
|`QuoteToOrderErrorDetailEvents`|[QuoteToOrderErrDtlEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_quotetoordererrdtlevent.htm)[]|Nillable|Contains a list of error messages and error codes if the request failed.|
|`ReplayId`|string|Nillable|Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.|
|`RequestIdentifier`|string|Nillable|The unique ID returned in the `actions/standard/createOrderFromQuote` response. Use this ID to identify the event for a specific request.|

