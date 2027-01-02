---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27ae43cf571cd08f2565a68d618091d3a9c252034e4cb7dc1add2d8e799a32e5
title: WorkforceCapacityUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workforcecapacityunit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workforcecapacityunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 709bf20ac9cb557f29479f7bb4f26a2f1d5830b441c0fd6fb31d231ef19014f6
products:
  - Salesforce Platform
---
# WorkforceCapacityUnit

Represents the number of resources allocated or needed for a specific set of work items at a timestamp within a specific duration.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license. To view, create, edit, or delete records, the user must have the Workforce Engagement Analyst permission set.

## Fields

### AdjustedCount

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Default value:** -1

### AssignedMaxCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 51.0

### AssignedTotalCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The number of shifts assigned at specific time period.

### AssignedTotalCountRounded

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 52.0

### AvailableMaxCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 51.0

### AvailableTotalCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The total number of shifts scheduled at a specific time period.

### AvailableTotalCountRounded

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 52.0

### Capacity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** Staffing prediction for a capacity plan.

### CapacityVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** CapacityVersion
- **Relationship type:** relationship
- **Refers to:** WorkforceCapacityVersion

### DateTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The timestamp of the data point.

### FeatureType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### IsOmni

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Description:** Derived from the isOmni field on WorkforceCapacity. Indicates that the workload is Omni-based.

The default value is 'false'.
- **Default value:** false

### IsShiftTemplateNonStandard

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates whether the shift template that’s used at a specific time period is a non-standard shift.

The default value is `false`.
- **Default value:** false

### JobProfileName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The derived field from the WorkDemographic SkillSet field.

### MaxCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The max number of resources allocated or needed at a specific time period.

### MeasureUnit

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The time interval (in minutes) used in capacity plans.

The default value is '1440'.
- **Possible values:**
  - **43200** — 43200 — Monthly for long-term capacity plans. This value is available in API version 54.0 and later.
  - **10080** — 10080 — Weekly
  - **1440** — 1440 — Daily
  - **60** — 60 — Hourly
  - **30** — 30 — 30 minutes. Reserved for future use.
  - **15** — 15 — 15 minutes. Reserved for future use.

### OriginalTotalCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The original total number of resources allocated or needed at specific time period calculated from the planning process.

### ResourceGap

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** Represents the resource gap between the available and required resources.

### ServiceTerritoryName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The derived field from the WorkDemographic Region field.

### ShiftDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0

### ShiftTemplateDuration

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The duration of the shift template that’s used at a specific time period.

### ShiftTemplateDurationType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates whether the duration of the shift template that’s used at a specific time period is in minutes or hours.

The default value is `H`.
- **Possible values:**
  - **H** — H (default) — Hours
  - **M** — M — Minutes
- **Default value:** H

### ShiftTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The ID of the shift template that’s used at a specific time period.

This is a relationship field.
- **Relationship name:** ShiftTemplate
- **Relationship type:** relationship
- **Refers to:** [ShiftTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shifttemplate.html)

### ShiftTemplateJobProfile

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The job profile that relates to the shift template that’s used at a specific time period.

### ShiftTemplateName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Name of the shift template that’s used at a specific time period.

### ShiftTemplateStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The start time of the shift template that’s used at a specific time period.

### TotalCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of resources allocated or needed at specific time period. It represents the updated count after the adjustment. This value is the same as `OriginalTotalCount` if no adjustments were made.

This is a calculated field.

### UpperLevelUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Relationship name:** UpperLevelUnit
- **Relationship type:** relationship
- **Refers to:** [WorkforceCapacityUnit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workforcecapacityunit.html)

### WorkDemographicId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The foreign key to WorkDemographic object.

This is a relationship field.
- **Relationship name:** WorkDemographic
- **Relationship type:** relationship
- **Refers to:** [WorkDemographic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workdemographic.html)

### WorkforceCapacityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The foreign key to WorkCapacity object.

This is a relationship field.
- **Relationship name:** WorkforceCapacity
- **Relationship type:** masterdetail
- **Refers to:** [WorkforceCapacity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workforcecapacity.html)

### ZonedDateTime

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0

