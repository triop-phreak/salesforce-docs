---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bb8bb500ccd63161be7e816e0b51f1684b85f87ba9c5b430a33043ed79f9d1c
title: AppointmentTopicTimeSlot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appointmenttopictimeslot.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appointmenttopictimeslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 004b4bcc47db279036eb714c7bcc819b6a7660a0561c03aa39d0846ea53b805f
products:
  - Salesforce Platform
---

# AppointmentTopicTimeSlot

Represents a lookup to a work type or a work type group for a time slot

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AppointmentTopicTimeSlotKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Non-editable validating field used to ensure no two rows have the same time slot and work type or work type group values in an instance.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name or ID of the AppointmentTopicTimeSlot object.

### OperatingHoursId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operating hours that contain the time slot.

This is a relationship field.
- **Relationship name:** OperatingHours
- **Relationship type:** relationship
- **Refers to:** [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html)

### TimeSlotId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the time slot.

This is a relationship field.
- **Relationship name:** TimeSlot
- **Relationship type:** relationship
- **Refers to:** [TimeSlot](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timeslot.html)

### WorkTypeGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The work type group associated with this time slot.

This is a relationship field.
- **Relationship name:** WorkTypeGroup
- **Relationship type:** relationship
- **Refers to:** [WorkTypeGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroup.html)

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The work type associated with this time slot.

This is a relationship field.
- **Relationship name:** WorkType
- **Relationship type:** relationship
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AppointmentTopicTimeSlotChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AppointmentTopicTimeSlotFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AppointmentTopicTimeSlotHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AppointmentTopicTimeSlotOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AppointmentTopicTimeSlotShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

