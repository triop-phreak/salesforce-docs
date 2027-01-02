---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c51f2a10a9f345151a2123cb88e0180a0d500021beede522a55978719e0979d
title: SchedulingAdherenceDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-schedulingadherencedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingadherencedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd161ad75587ef2846fa5b19deb11216946dff570f24f60e7a620cf1efebd861
products:
  - Salesforce Platform
---
# SchedulingAdherenceDetail

Represents the breakdown of daily shift adherence data by agent status.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org requires a Workforce Engagement license, and both Workforce Engagement and Omni-Channel must be enabled. The user requires the Workforce Engagement Planner or Workforce Engagement Admin permission set.

## Fields

### AdherenceMinutes

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** 0

### AdherencePercentage

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A number that identifies this detail record.

### ScheduledMinutes

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** 0

### SchedulingAdherenceSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Scheduling Adherence Summary.

This is a relationship field.
- **Relationship name:** SchedulingAdherenceSummary
- **Relationship type:** masterdetail
- **Refers to:** [SchedulingAdherenceSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingadherencesummary.html)

### ShiftSegmentTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ShiftSegmentType
- **Relationship type:** relationship
- **Refers to:** [ShiftSegmentType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftsegmenttype.html)

### ShiftSegmentTypeName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

