---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccaeb8d010c9580f80dbbbf9c7a6fe63f549fcc84948ac83f522decdf2825f64
title: InteropTopicSubcrEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-interoptopicsubcrevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-interoptopicsubcrevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c210d75db3968c23a31d7692e609031b29f27bcd08b5afaed71917dc2cfaacbe
products:
  - Salesforce Platform
---

# InteropTopicSubcrEvent

Represents the structure of the interoperability topic subscription event that's sent from the publisher to Mulesoft. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `FilterParameterInfo`

**Type:** textarea

**Properties:** Create, Nillable

**Description:** The filter parameter specified for the associated interoperability topic.

### `InteropTopicId`

**Type:** reference

**Properties:** Create

**Description:** The associated interoperability topic. This field is a relationship field.

**Relationship Name:** InteropTopic

**Refers To:** InteropTopic

### `InteropTopicSubscriptionId`

**Type:** reference

**Properties:** Create, Nillable

**Description:** The associated interoperability topic subscription. This field is a relationship field.

**Relationship Name:** InteropTopicSubscription

**Refers To:** InteropTopicSubscription

### `NotificationPayload`

**Type:** textarea

**Properties:** Create, Nillable

**Description:** The payload sent with the notification.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `ResourceIdentifier`

**Type:** string

**Properties:** Create

**Description:** The identifier of the resource related to the interoperability topic subscription event.

### `ResourceName`

**Type:** string

**Properties:** Create

**Description:** The name of the resource related to the interoperability topic subscription event.

