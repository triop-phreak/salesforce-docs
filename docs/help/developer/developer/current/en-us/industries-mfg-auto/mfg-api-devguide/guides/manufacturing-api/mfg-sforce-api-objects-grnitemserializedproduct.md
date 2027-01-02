---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eacf386ec84090019bd5619c0d4647fb99354bef4efcc6c51337af9a3ad96d6b
title: GRNItemSerializedProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-sforce-api-objects-grnitemserializedproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-grnitemserializedproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bac9fcd9fc69034d2001196f0761555ea6c2448af1452937a1f1e3fbcedfd5f
products:
  - Manufacturing
---

# GRNItemSerializedProduct

Represents an individual serialized unit received against a Goods Received Note (GRN) item, which associates a specific serial number with the receipt and indicates whether the unit is damaged. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Additional notes or remarks related to this Goods Received Note item.

### GoodsReceivedNoteItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The Goods Received Note Item associated with this serialized product.

  This field is a relationship field.

- **Relationship Name**: GoodsReceivedNoteItem
- **Relationship Type**: Master-detail
- **Refers To**: GoodsReceivedNoteItem (the master object)

### GrnItemProductionBatchId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The production batch associated with the Goods Received Note item that contains this serialized product.

  This field is a relationship field.

- **Relationship Name**: GrnItemProductionBatch
- **Refers To**: GRNItemProductionBatch

### IsAccepted

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the serialized product is accepted.
- **Default value**: `false`

### IsDamaged

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the serialized product is damaged.
- **Default value**: `false`

### ProductId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The product associated with this Goods Received Note item.

  This field is a relationship field.

- **Relationship Name**: Product
- **Refers To**: Product2

### ProductionBatchId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The production batch associated with this serialized product.

  This field is a relationship field.

- **Relationship Name**: ProductionBatch
- **Refers To**: ProductionBatch

### PurchaseOrderItemNumberId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The specific item number from the related purchase order.

  This field is a relationship field.

- **Relationship Name**: PurchaseOrderItemNumber
- **Refers To**: PurchaseOrderItem

### SerialNumber

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The serial number associated with the product.

### SerializedProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The serialized product for which the Goods Received Note was created.

  This field is a relationship field.

- **Relationship Name**: SerializedProduct
- **Refers To**: SerializedProduct

### StatusCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The current status of the item within the Goods Received Note process.
- **Possible values**:

  - `Approved`
  - `Cancelled`
  - `Closed`
  - `Draft`
  - `Inspected`
  - `Pending Inspection`
  - `Pending Receipt`
  - `Received`
  - `Rejected`
  - `Returned`
  - `Submitted`

### IsUnusable

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this item is unusable (true) or not (false).

### UnusableType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The physical state of the unusable item, such as damaged, expired, lost, or stolen.
- **Possible values**:

  - `Damaged`
  - `Expired`
  - `Lost`
  - `Stolen`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[GRNItemSerializedProductHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
