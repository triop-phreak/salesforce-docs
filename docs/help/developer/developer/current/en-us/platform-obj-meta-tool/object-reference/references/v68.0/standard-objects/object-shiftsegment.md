---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 881289fb69fe94f34fd8c18633375c585689884396854d7c7c6ef87a3c0928af
title: ShiftSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-shiftsegment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftsegment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d000fee391c268acd712d10ddacba424f951f7f03abaf132cec24be31b2fdb1e
products:
  - Salesforce Platform
---
# ShiftSegment

Represents a scheduled activity within a shift.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license and Workforce Engagement must be enabled. The user requires the Workforce Engagement Planner or Workforce Engagement Admin permission set.

## Fields

### CapacityPlanScheduleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** CapacityPlanSchedule
- **Relationship type:** relationship
- **Refers to:** WorkforceCapacityPlan

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the shift segment ends.

### IsInAdherence

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the agent is in adherence (`true`) or not (`false`) for the scheduled segment activity.

The default value is `true`.
- **Default value:** true

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the shift segment.

### SegmentTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique ID of the associated shift segment type.

This is a relationship field.
- **Relationship name:** SegmentType
- **Relationship type:** relationship
- **Refers to:** [ShiftSegmentType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftsegmenttype.html)

### ShiftId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID of the shift in which the segment is scheduled.

This is a relationship field.
- **Relationship name:** Shift
- **Relationship type:** masterdetail
- **Refers to:** [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html)

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the shift segment starts.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShiftSegmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 68.0.

