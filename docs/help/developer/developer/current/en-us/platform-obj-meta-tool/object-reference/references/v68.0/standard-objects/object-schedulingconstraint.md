---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c19c01a0bae89063247deb2f0201b6457cb6e99febd8348e0df29d19ff6c4465
title: SchedulingConstraint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-schedulingconstraint.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingconstraint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49e7efdad40986ef8d8899aaa4fd054c9b99ba7f7f9e23894a05ac5b451057ae
products:
  - Salesforce Platform
---
# SchedulingConstraint

Represents scheduling constraints on each service resource.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The org requires the Workforce Engagement license. To view records, the user requires the Workforce Engagement Agent permission set. To create, edit, or delete records, the user requires the Workforce Engagement Planner permission set.

## Fields

### BreakEarliestStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### BreakLatestStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### CalculationMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 67.0

### IsAllTravelIncluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### IsLunchBreaksIncluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### IsResourceAbsencesIncluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### IsTravelFromHomeExcluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### IsTravelToHomeExcluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### MaxContractValueForPayPeriod

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### MaxNonstandardShiftsPerMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The maximum number of non-standard shifts assigned to an agent in a month.

### MaxShiftsPerDay

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of shifts an agent can have in a day.

### MaxShiftsPerMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of shifts an agent can have in a month.

### MaxShiftsPerWeek

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of shifts an agent can have in a week.

### MaxWorkHrPerShftPerWk

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### MaxWorkingHoursPerDay

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The maximum number of hours an agent can have in a day.

### MaxWorkingHoursPerMonth

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The maximum number of hours an agent can have in a month.

### MaxWorkingHoursPerWeek

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The maximum number of hours an agent can have in a week.

### MinContractValueForPayPeriod

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The scheduling constraint record name.

### ResourceAbsenceFieldToSum

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### RestTimeMinutes

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The minimum rest time, in minutes, between an agent’s consecutive shifts.

### SvcAppointmentFieldToSum

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SchedulingConstraintOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SchedulingConstraintShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

