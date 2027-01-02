---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b74a85f5ebb24b5e8a6bfda3c65b69ab09a46d5b8d7cec389a96d4f7184355fc
title: WorkReportError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-workreporterror.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-workreporterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a3c8558452473c55d2ffd74c5aa079c7a5e2eaf51fe161d099ff3f1c6e2cad8
products:
  - Energy and Utilities
---

# WorkReportError

Represents errors in the Work Report through the Work Report Line Item object. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The following fields are available only with the Contractor Work Report Access and User Work Report Access permission sets.

## Fields

### Code

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Code that represents the error.
-   **Possible values**:

    -   `Account Missing`
    -   `Invalid Product`
    -   `Invalid Program`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The instructions and information about the error that can be used to diagnose and fix the error.

### IsOverridden

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the work report error can be overridden for work report submission.
-   **Default value**: `false`

### OverrideReason

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason why the work report error was overridden.

### WorkReportLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Work Report Line Item object associated with the Work Report Error..
-   **Relationship Name**: WorkReportLineItem
-   **Relationship Type**: Lookup
-   **Refers To**: WorkReportLineItem
