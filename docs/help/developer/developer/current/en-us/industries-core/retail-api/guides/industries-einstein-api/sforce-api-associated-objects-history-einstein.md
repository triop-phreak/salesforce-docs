---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9782543b5dc1c3228a05a60da66aaeb2bac7c806d3e1157b04b245dc4b493e2
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/industries-einstein-api/sforce-api-associated-objects-history-einstein.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history-einstein.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7fde31e3a465fa7e62324ff4bed5d00d77780bacdeb2db6a40ff21119690fc3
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

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

-   AiVisitRecommendationHistory
-   AiVisitRecommendRequestHistory

