---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0bef9b544abd3173be757fcac4242e63a9ad3b7daa25d3f444915b58a904d50
title: ObjectMilestoneCreatedDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-objectmilestonecreateddtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-objectmilestonecreateddtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb8f8e32a43fa3a25c9fbea6ee2019dd26d0abf36dc333d87728bd774df31bd0
products:
  - Salesforce Platform
---

# ObjectMilestoneCreatedDtlEvent

Each row represents information that contains the object milestone created in object milestone created event object.  This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ObjectMilestoneId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The object milestone that's associated with the record. This field is a relationship field.

**Relationship Name:** ObjectMilestone

**Refers To:** ObjectMilestone

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

