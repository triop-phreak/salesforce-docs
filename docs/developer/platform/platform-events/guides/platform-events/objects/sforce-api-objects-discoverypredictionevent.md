---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b0b9e157297d9454c4b34964ebfb35cc5ada5d5bb56e864eb561b485bc218f6
title: DiscoveryPredictionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-discoverypredictionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-discoverypredictionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 843c1d6bd6d9cc9ac54dff0111a1f5e5ca59df1fe3a72f6658c49c087bd1634b
products:
  - Salesforce Platform
---

# DiscoveryPredictionEvent

Notifies subscribers when Einstein Discovery has written prediction history results. This object is available in API version 57.0 and later.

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

`/event/DiscoveryPredictionEvent`

## Special Access Rules

Users with CRM Analytics licenses have read access.

## Fields

### `ActualValue`

**Type:** string

**Properties:** Nillable

**Description:** The actual value of the outcome field on the Einstein Discovery predicted object.

### `CreatedBy`

**Type:** user

**Properties:** Nillable

**Description:** The user that started the Einstein Discovery prediction run.

### `CreatedById`

**Type:** ID

**Properties:** Nillable

**Description:** The unique ID of the user that started the Einstein Discovery prediction run.

### `CreatedDate`

**Type:** dateTime

**Properties:** Nillable

**Description:** The creation date of the event.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `GoalId`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the Einstein Discovery prediction goal.

### `HasError`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** `true` if there was an error while making the prediction, `false` otherwise.

### `ModelId`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the Einstein Discovery model used for the prediction.

### `PredictedValue`

**Type:** string

**Properties:** Nillable

**Description:** The predicted value from the Einstein Discovery prediction run.

### `PredictionTime`

**Type:** dateTime

**Properties:** Nillable

**Description:** The date and time of the Einstein Discovery prediction run.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RunId`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the Einstein Discovery prediction run.

### `TargetEntity`

**Type:** string

**Properties:** Nillable

**Description:** The target entity that Einstein Discovery is writing prediction results to.

### `TargetField`

**Type:** string

**Properties:** Nillable

**Description:** The target field that Einstein Discovery is writing the prediction value to.

### `TargetId`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the target entity Einstein Discovery is writing prediction results to.

### `ValueType`

**Type:** string

**Properties:** Nillable

**Description:** The type of the Einstein Discovery prediction value.

