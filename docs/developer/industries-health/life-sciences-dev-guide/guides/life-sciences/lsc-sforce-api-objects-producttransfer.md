---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9143ee0feceb64c30f170bd14d48ed76ee55ca55a75c33d8656a70c3512be3d
title: ProductTransfer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-producttransfer.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-producttransfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e82ba8dd7f2247868cdb6b3b1a5b34a1795c2e6bbeebe26467d1454ab9a154cb
products:
  - Life Sciences
---

# ProductTransfer

Standard and custom fields extend the standard Product Transfer object to represent information about the transfer of inventory between locations. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InventoryCountReferenceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The inventory count record where the product transfer is recorded.

  This field is a relationship field.

- **Relationship Name**: InventoryCountReference
- **Refers To**: InventoryCntProdtBatchItem

### InventoryOperationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The inventory operation associated with the product transfer.

  This field is a relationship field.

- **Relationship Name**: InventoryOperation
- **Refers To**: InventoryOperation

### ProductionBatchId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The production batch associated with the transferred products.

  This field is a relationship field.

- **Relationship Name**: ProductionBatch
- **Refers To**: ProductionBatch

### ReceivedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the transferred product is received at the destination location.

### TransferCause

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the cause of the product transfer.

### WarningMessage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The warning message displayed to the end user during product transfer.

**See Also**

- [_Object Reference for the Salesforce Platform_: ProductTransfer](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_producttransfer.htm)
