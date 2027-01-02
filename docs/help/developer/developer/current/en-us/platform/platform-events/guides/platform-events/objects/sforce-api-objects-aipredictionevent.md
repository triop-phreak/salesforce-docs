---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebe7ad15c3a47fec018ccaaf540e5c935c90dd66921cd717ac4efb53b705ee80
title: AIPredictionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-aipredictionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-aipredictionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8730a3a63815d979c2c02538dff3ab75becabad94e0afe587abbdef482b8730
products:
  - Salesforce Platform
---

# AIPredictionEvent

Notifies subscribers when an Einstein feature, such as Prediction Builder or Case Classification, has written prediction results back to a target object and AI prediction field. This object is available in API version 46.0 and later.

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

`/event/AIPredictionEvent`

## Special Access Rules

Users with Customize Application permission have read access.

## Event Delivery Allocation Enforced

No

**See Also**  


-   [*Object Reference for Salesforce and Lightning Platform* : AIRecordInsight](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_airecordinsight.htm)

## Fields

### `Confidence`

**Type:** double

**Properties:** Nillable

**Description:** Relative confidence strength of the generated prediction result. Higher values (near 1.0) indicate stronger confidence.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `FieldName`

**Type:** string

**Properties:** Nillable

**Description:** API name of the AI prediction field that prediction results were written back to. An AI prediction field is a custom field created for storing and displaying the prediction scores on records. The name is specified in `ObjectName.FieldName` format, for example, `Lead.predicted_score__c`. For Case Classification prediction results, this field can be null.

### `HasError`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** `true` if there was an error while gathering information to create an event message, `false` otherwise.

### `InsightId`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the created AIRecordInsight record that generated the event message.

### `PredictionEntityId`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the created AIInsightValue record associated with the AIRecordInsight that generated the event message.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `TargetId`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the record Einstein is writing prediction results to.

## Usage

When Einstein writes prediction results back to AI prediction fields, record save custom logic, such as Apex triggers, workflow rules, and assignment rules, aren’t run for efficiency reasons. To add custom logic based on Einstein prediction results, subscribe to AIPredictionEvent for notifications of prediction result updates. Every time prediction results are written back to a Salesforce record, an AIPredictionEvent event is created and AIPredictionEvent subscribers are notified.

