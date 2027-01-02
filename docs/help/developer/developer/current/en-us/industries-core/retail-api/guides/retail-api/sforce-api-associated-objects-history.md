---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 999d44b6e4d7339e111d46efd98fb855f01f162bb9a82c9db91a52fe3f403e6e
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ff89b8dbd34e623ca5e6a3579c816d7f6e158692c4225abf0ee4ea27a1ac734
products:
  - Consumer Goods
---

# *StandardObjectName*History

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
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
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

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

-   AssessmentIndicatorDefinitionHistory
-   AssessmentTaskHistory
-   AssessmentTaskContentDocumentHistory
-   AssessmentTaskDefinitionHistory
-   AssessmentTaskIndDefinitionHistory
-   OtherComponentTaskHistory
-   RetailStoreGroupAssignmentHistory
-   VisitHistory
-   AssortmentProduct

