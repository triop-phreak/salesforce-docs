---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b5c310abeda70fe0060cb771ddeab8b0700ce197fe5679329c3fb61173b75f1
title: GRNItemBatchUnusableQtyDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-sforce-api-objects-grnitembatchunusableqtydtl.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-grnitembatchunusableqtydtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87c733ddb8d3db6670d04c9410c285bca79cf8d33fb85d06845f2824d37265b4
products:
  - Manufacturing
---

# GRNItemBatchUnusableQtyDtl

Represents the information about a Goods Received Note (GRN) item's product batch quantity by physical state, recording how many units within the batch fall into the unusable status, and the reason such as damaged, expired, lost, or stolen. Helps distributors keep track of the unavailable inventory in a product batch for manufacturing business operations. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### GoodsReceivedNoteItemId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The Goods Received Note Item associated with the Goods Received Note Item Batch Unusable Quantity Detail.

  This field is a relationship field.

- **Relationship Name**: GoodsReceivedNoteItem
- **Refers To**: GoodsReceivedNoteItem

### GrnItemProductionBatchId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The Goods Received Note Item Product Batch associated with the Goods Received Note Item Product Batch Unusable Quantity Detail.

  This field is a relationship field.

- **Relationship Name**: GrnItemProductionBatch
- **Relationship Type**: Master-detail
- **Refers To**: GRNItemProductionBatch (the master object)

### LastSyncedQuantity

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The last synced quantity of the unusable goods in the product batch.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the Goods Received Note Item Product Batch Unusable Quantity Detail.

### Quantity

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The quantity of the goods that are unusable in the product batch.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The physical state of the unusable goods in the product batch, such as damaged, expired, lost, or stolen.
- **Possible values:**

  - `Damaged`
  - `Expired`
  - `Lost`
  - `Stolen`
