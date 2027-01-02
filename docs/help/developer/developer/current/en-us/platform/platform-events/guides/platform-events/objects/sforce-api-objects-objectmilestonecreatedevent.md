---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04150961f1b7025e237bf5d217b2feb7f59441ad11d06fb117cb7c864020c2b3
title: ObjectMilestoneCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-objectmilestonecreatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-objectmilestonecreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0aa04304e247f156ab3c388032880875e7891612ca1f759d655fe422631d4fc
products:
  - Salesforce Platform
---

# ObjectMilestoneCreatedEvent

Each row represents information that contains collection of object milestone created details event records for object milestone. Use this event to iterate the list to react per milestone for subscribers.  This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `MilestoneParentId`

**Type:** reference

**Properties:** Create, Nillable

**Description:** The ID of the parent object type for object milestone that's associated with the record. This field is a relationship field.

**Relationship Name:** MilestoneParent

**Refers To:** IndividualApplication

### `ObjectMilestoneDetails`

**Type:** complexvalue

**Properties:** Create, Nillable

**Description:** The details of the object milestone that's created for the event.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `SlaProcessId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The SLA process that's associated with the record. This field is a relationship field.

**Relationship Name:** SlaProcess

**Refers To:** SlaProcess

