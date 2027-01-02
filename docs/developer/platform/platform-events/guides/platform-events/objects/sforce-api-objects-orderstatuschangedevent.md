---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b7ca0c107d513e3060e4ad8df869c3448241ce99fd4cf9cc7eace087fe41f9d
title: OrderStatusChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-orderstatuschangedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-orderstatuschangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d186d469c6fe2fd40d63c4c46c3011b6434e650c7ed0a8aa85b3a7e0562e2c2
products:
  - Salesforce Platform
---

# OrderStatusChangedEvent

Notifies subscribers of changes to the status of an order record. Use this event to trigger flows and processes in your order workflow. This object is available in API version 51.0 and later.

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

`/event/OrderStatusChangedEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use. The order status's correlation identifier related to this event. This field is available in API version 55.0 and later.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `NewStatus`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** The order's status after the status change. Possible values are:

-   `Activated`
-   `Draft`
-   `Superseded—This value is applicable only to Revenue Cloud Advanced users and is available in API version 64.0 and later.`

### `NewStatusCode`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** The order `StatusCode` after the status change. Possible values are:

-   `Activated`
-   `Draft`
-   `Superseded—This value is applicable only to Revenue Cloud Advanced users and is available in API version 64.0 and later.`

### `OldStatus`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** The order's status before the status change. Possible values are:

-   `Activated`
-   `Draft`
-   `Superseded—This value is applicable only to Revenue Cloud Advanced users and is available in API version 64.0 and later.`

### `OldStatusCode`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** The order `StatusCode` before the status change. Possible values are:

-   `Activated`
-   `Draft`
-   `Superseded—This value is applicable only to Revenue Cloud Advanced users and is available in API version 64.0 and later.`

### `OrderId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the order whose status was changed. Used only if the order is an Original Order.

### `RelatedOrderId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the order whose status was changed. Used only if the order isn't an Original Order.

### `RelatedOrderType`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** The type of related order. Shown only if the order with the changed status isn't an OriginalOrder. Possible values are: Values are `Change Order` or `Reduction Order`.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use. ID of the request that triggered the event. This field is available in API version 55.0 and later.

## Usage

To use OrderStatusChangedEvent, Enable Order Events must be enabled in the Order Settings page.

When an order is created and activated in one transaction, `OldStatus` is `Draft` and `NewStatus` is `Activated`.

When an order's status is updated multiple times in one transaction, `OldStatus` is the status at the beginning of the transaction before any changes. `NewStatus` is the final status after all updates.

