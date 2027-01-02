---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e836515bf9e0b2b62c0902d7a7035eab8ea38323c4e13e3083e8e825992795eb
title: BudgetPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-budgetperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-budgetperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21cc4ce3af8917343babe88815a7bf5d43e7edccce26678b9844605ea256235d
products:
  - Public Sector
---



# BudgetPeriod

Defines a distinct time interval in which the estimate applies. This object is available in API version 57.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Budgets system permission is assigned to users.

## Fields

### BudgetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent budget that's associated with the budget period.

  This field is a relationship field.

- **Relationship Name**: Budget
- **Relationship Type**: Master-Detail
- **Refers To**: Budget

### IsSubmitted

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the budget has been submitted. This field is available from API version 59.0 and later.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the budget period.

### PeriodEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the budget period ends.

### PeriodStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the budget period.

### SequenceNumber

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The order in which the budget period is shown.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BudgetPeriodFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [BudgetPeriodHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
