---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4a8d75ca51b84e5c9bf49df0aad3d4d5e0aaa3132aa017a0f851ba1c0116a06
title: TimeSheetSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_timesheetspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheetspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0927917b79058b39a2389831e3c00b5bd9f7aa4d166140f26293a47e6f6d2a6
products:
  - Consumer Goods
---
# TimeSheetSpec

Each row represents the validation and workflow rules for a timesheet, such as maximum activity hours and whether users can backdate entries. This object helps to automate the approval routing to regional leads and maintain compliance with regional labor laws.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityDurationUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the unit of measure (such as hours or minutes) for the maximum activity duration.

Possible values are:

-   `Hours`
-   `Minutes`

### CreationDeviceType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the device type used to create the time sheet.

Possible values are:

-   `Both`
-   `Laptop`
-   `Mobile`

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the time sheet specification.

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The display order of the time sheet specification.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related internal organization unit.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the time sheet specification is active.

### IsTotActvtyDrtnChkEnab

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the cumulative duration of all time sheet entries cannot exceed the defined maximum limit for the day.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MaxTotalActvtyDrtn

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the maximum cumulative time allowance for submitting entries on a single time sheet. This value is compared against the Maximum Total Activity Duration to enable auto-rejection.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the time sheet specification.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PostdatingDuration

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The numerical value that defines the maximum allowable period for backdating a time sheet entry from the current date.

### PostdatingDurationUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the number of units (days, weeks, or months) a time sheet filed can be postdated against the current date.

Possible values are:

-   `Days`
-   `Months`
-   `Weeks`

### ReferencedApprovalStatus

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Time Sheet status values that represent an approval required phase and when a time sheet created from this specification enters one of these statuses the system treats it as awaiting supervisor action.

### ShouldAllowPostdating

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a time sheet can be created for a date in the past.

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the usage type of the time sheet specification.

Possible values are:

-   `Retail`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TimeSheetSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[TimeSheetSpecOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[TimeSheetSpecShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
