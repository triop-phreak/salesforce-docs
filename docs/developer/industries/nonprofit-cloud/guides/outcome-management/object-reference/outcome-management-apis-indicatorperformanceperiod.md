---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9f4d3b8e00b2ba475b62d70836a9b79b57218fb9a7eaaff76fcf2998c669d85
title: IndicatorPerformancePeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/outcome-management/object-reference/outcome-management-apis-indicatorperformanceperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/outcome-management-apis-indicatorperformanceperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5bf36616ac72b0f960c41efd6515a6b0c1adc760191e70ed533f40dd0458ceb
products:
  - Nonprofit
---

# IndicatorPerformancePeriod

Represents information about a specified time period including the frequency at which indicator results should be calculated and the baseline value of the indicator. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

- This object is available in products that include the Outcome Management license where Outcome Management is enabled and the Manage Outcomes system permission is assigned to users.
- This object is available in Net Zero Cloud with a Growth license where the Manage Environmental, Social, and Governance Programs system permission is assigned to users.

## Fields

### BaselineDescription

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the baseline value.

### BaselineValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The value of the indicator assignment at the beginning of the indicator performance period.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the indicator performance period.

### IndicatorAssignmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The indicator assignment that’s associated with the indicator performance period.

  This field is a relationship field.

- **Relationship Name**: IndicatorAssignment
- **Relationship Type**: Master-Detail
- **Refers To**: IndicatorAssignment

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastResultMeasurementDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The date when the last result value was measured.

  This field is a calculated field.

### LastResultValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The result value from the most recently measured indicator result.

  This field is a calculated field.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the indicator performance period.

### TargetProgress

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the progress of the target within the time period.
- **Possible values**:

  - `At Risk`
  - `Complete`
  - `Not Met`
  - `Not Started`
  - `On Track`

### TargetValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The target value of the indicator assignment within the time period.

### TimePeriodId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The time period that is associated with the indicator performance period.

  This field is a relationship field.

- **Relationship Name**: TimePeriod
- **Relationship Type**: Lookup
- **Refers To**: TimePeriod

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IndicatorPerformancePeriodFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [IndicatorPerformancePeriodHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
