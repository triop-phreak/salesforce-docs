---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3e516b18a32939c8d811847b7d3ac12b43090e5c8cb05dd4c9b79cb4e6bf45f
title: TimeSheetValidationError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-timesheetvalidationerror.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-timesheetvalidationerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 285bb1524828b32f2622169f42d76e4b9b61423fc9326c8dced78602a4b0453f
products:
  - Energy and Utilities
---

# TimeSheetValidationError

Represents validation errors in time sheets, time sheet entries, and time sheet entry items based on the rules defined by the admin. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the category of the time sheet validation error.
-   **Possible values**:

    -   `Data Validation`
    -   `Meal Time Validation`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The description of the time sheet validation error.

### IsResolved

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the time sheet validation error is resolved (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The ID of the time sheet validation error.

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The time sheet or time sheet entry record associated with the validation error. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceRecord
-   **Refers To**: TimeSheet, TimeSheetEntry

### ReferenceRecordObjectName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of the object that's associated with the validation error.

### ServiceResourceCostRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service resource cost rule associated with the time sheet validation error. This field is a relationship field.
-   **Relationship Name**: ServiceResourceCostRule
-   **Refers To**: ServiceResourceCostRule
