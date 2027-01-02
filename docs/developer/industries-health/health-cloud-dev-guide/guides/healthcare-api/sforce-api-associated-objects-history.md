---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c6d5036e73e9c9eefcf3390035747e9eadb156cdd1d8fc137c1709348bd2d8f
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d66c7f5e7d8ce9bf32b139bd2f985e80c78317577683cae30d379a65b8963a2
products:
  - Life Sciences
---

# StandardObjectNameHistory

*StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses *StandardObjectName*History syntax. For example, AccountHistory represents the history of changes to the values of an account record’s fields. We list the available associated history objects at the end of this topic. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### StandardObjectNameId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the standard object.

### DataType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nilable, Restricted picklist, Sort
-   **Description**: Data type of the field that was changed.

### Field

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Name of the field that was changed.

### NewValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: New value of the field that was changed.

### OldValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: Old value of the field that was changed.

