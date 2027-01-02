---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 981d6f416fff77c29855baab0e2f0f38114a1c8343c3ed792ea66001f256e96e
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f980c6de015c1586803edfac23ea2267bb8b6b04286b8132a12895260fe8750
products:
  - Manufacturing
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

These objects follow the standard pattern for associated history objects.

-   AcctMgrTargetHistory
-   AcctMgrTargetDstrHistory
-   AcctMgrPeriodicTargetDstrHistory
-   GRNItemProductionBatch
-   GRNItemSerializedProduct
-   InventoryBatchItemReservation
-   InvItemInstanceReservation
-   PurchaseOrderItem
-   ProductBatchItem
-   ProductionBatch
-   ProductLaborCode
-   SalesAgreementProductHistory
-   SalesAgreementProductScheduleHistory

