---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99058ab8e58f42c7decccaeaa799f309b2de5044edeeef5486a0dfba27945e11
title: CreateAssetOrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-createassetorderevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-createassetorderevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b170e8925ffe2edae567e3aa5e96fe2108d2ed3e94535cf614c857cc4a6542b7
products:
  - Salesforce Platform
---

# CreateAssetOrderEvent

Notifies subscribers that the process started by the `/actions/standard/createOrUpdateAssetFromOrder` or `/actions/standard/createOrUpdateAssetFromOrderItem` request is complete. If the process is successful, use this event to learn about the new assets. If the request isn't successful, use this event to learn about the errors and how to fix them. This object is available in API version 55.0 and later.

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

`/event/CreateAssetOrderEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available if Subscription Management or Revenue Cloud is enabled in your org. Users must have Read access on this event to receive or view event notifications.

## Fields

### `AssetDetails`

**Type:** [CreateAssetOrderDtlEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-createassetorderdtlevent.md)

**Properties:** Nillable

**Description:** A list of AssetDetail records created as a result of a successful request. Each AssetDetail contains an order item ID, asset ID, and IsSuccess flag. If the request failed, the AssetDetail also contains an error code and error message.

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `IsLastEvent`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether this event is the final event in the request (`true`) or not (`false`). If `true`, then there are no more events associated with the request. This field is populated only in the final event in the request. The default value is `false`. This field is available in API version 62.0 and later.

### `OrderIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The ID of the order associated with this event. Available with Revenue Cloud in API version 64.0 and later.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Id of the request that triggered the event.

## Example

A user successfully runs a `createOrUpdateAssetFromOrder` request on an order with two order items. The published createAssetOrderEvent contains this information.

-   RequestId: 0001
-   AssetDetail

    -   OrderItemId: 802XX0000000001
    -   AssetId: 02iXX000000001
    -   IsSuccess: True
-   AssetDetail

    -   OrderItemId: 802XX0000000001
    -   AssetId: 02iXX000000002
    -   IsSuccess: True

## Example

A user runs a `createOrUpdateAssetFromOrder` request on an order with two order items, but doesn't have Create access on assets. The request fails, and the published createAssetOrderEvent contains this information.

-   RequestId: 0002
-   AssetDetail

    -   OrderItemId: 802XX0000000001
    -   IsSuccess: False
    -   ErrorCode: `INSUFFICIENT_ACCESS`
    -   ErrorMessage: User doesn’t have Create Access to asset.
-   AssetDetail

    -   OrderItemId: 802XX0000000001
    -   IsSuccess: False
    -   ErrorCode: `INSUFFICIENT_ACCESS`
    -   ErrorMessage: User doesn’t have Create Access to asset.

