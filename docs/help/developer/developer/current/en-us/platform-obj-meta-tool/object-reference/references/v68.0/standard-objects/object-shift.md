---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2c4fbf71bc69bb363665b718504169edb8f231ec59f540dd203d3b7a99e995f
title: Shift
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-shift.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2f8e9eb7849b133de938f3e07ba08ac0feee2d4e44cdfda11ead55f165f0c02
products:
  - Salesforce Platform
---
# Shift

Represents a shift for service resource scheduling.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `upsert()`

## Special Access Rules
- Field Service, Service Engagement, or Workforce Engagement must be enabled. For Field Service, users must have Field Service permissions. For Service Engagement, users must have the Service Engagement Planner permission set. For Workforce Engagement, users must have the Workforce Engagement Admin or Planner permission set.

## Fields

### AppointmentCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Relationship name:** AppointmentCategory
- **Relationship type:** relationship
- **Refers to:** AppointmentCategory

### BackgroundColor

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Sets a background color when shifts are displayed in the UI. Use a 3- or 6-digit hexadecimal format, for example #FF00FF.

### EndLatitude

- **Type:** double
- **Properties:** Create, Update

### EndLongitude

- **Type:** double
- **Properties:** Create, Update

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time that the shift ends.

### EndXyzEncoded

- **Type:** string
- **Properties:** Nillable

### IsHolidayShift

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Indicates a shift that overlaps with holiday hours. The default value is false.
- **Default value:** false

### IsNonStandard

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates whether the shift is nonstandard, such as overtime or on-call shifts.

The default value is false.
- **Default value:** false

### JobProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The job profile associated with the shift.
- **Relationship name:** JobProfile
- **Relationship type:** relationship
- **Refers to:** [JobProfile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofile.html)

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The label that a shift is given.

### RecordsetFilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The ID of the recordset filter criteria selected for the shift.

This is a relationship field.
- **Relationship name:** RecordsetFilterCriteria
- **Relationship type:** relationship
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### RecurrenceEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### RecurrencePattern

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### RecurrenceStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### RequestType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### SchedulingMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The ID of the service resource the shift belongs to.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The ID of the service territory the shift belongs to.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### ShiftNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The number automatically given to the shift upon creation.

### ShiftTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The shift template ID, if the shift was created from a shift template.

This is a relationship field.
- **Relationship name:** ShiftTemplate
- **Relationship type:** relationship
- **Refers to:** [ShiftTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shifttemplate.html)

### StartLatitude

- **Type:** double
- **Properties:** Create, Update

### StartLongitude

- **Type:** double
- **Properties:** Create, Update

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time that the shift starts.

### StartXyzEncoded

- **Type:** string
- **Properties:** Nillable

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Describes the status of the shift. Users can create custom values. Default values are:
- **Possible values:**
  - **Tentative** — Tentative
  - **Published** — Published
  - **Confirmed** — Confirmed

### StatusCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Describes the status of the shift using static values. This field is derived from `Status` using the mapping defined in setup.
- **Possible values:**
  - **Tentative** — Tentative
  - **Published** — Published
  - **Confirmed** — Confirmed

### TimeSlotType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Type of time slot for the shift. The same setup values as the `TimeSlot` field in the OperatingHours object.
- **Possible values:**
  - **Normal** — Normal
  - **Extended** — Extended

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 56.0

### WorkforceCapacityPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Relationship name:** WorkforceCapacityPlan
- **Relationship type:** relationship
- **Refers to:** WorkforceCapacityPlan

## Usage

Scheduling and dispatching service resources using shift data is not supported in API version 46.0, and is a pilot feature in API version 47.0.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShiftChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

- [ShiftFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ShiftHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shifthistory.md)

- [ShiftOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftownersharingrule.md)

- [ShiftShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftshare.md)

