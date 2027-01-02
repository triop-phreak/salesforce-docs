---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b590f87549fbc5f6101372052fed57894eaa33a7c3254b28d4ee5d2d1a8ed633
title: GRNItemUnusableQtyDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-sforce-api-objects-grnitemunusableqtydetail.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-grnitemunusableqtydetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a4504160fa2fe70e7d9c58018a3c2442468c466be169fd5c672be44e9e08ce1
products:
  - Manufacturing
---

# GRNItemUnusableQtyDetail

Represents the information about a Goods Received Note (GRN) item's quantity by physical state, recording how many units fall into the unusable status, and the reason such as damaged, expired, lost, or stolen. Helps distributors keep track of the unavailable inventory for manufacturing business operations. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### GoodsReceivedNoteItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The Goods Received Note Item associated with the Goods Received Note Item Unusable Quantity Detail.

  This field is a relationship field.

- **Relationship Name**: GoodsReceivedNoteItem
- **Relationship Type**: Master-detail
- **Refers To**: GoodsReceivedNoteItem (the master object)

### LastSyncedQuantity

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The unusable quantity that was last synced for the Goods Received Note item.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the Goods Received Note Item Unusable Quantity Detail.

### Quantity

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The quantity of the goods that are unusable.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The physical state of the unusable goods, such as damaged, expired, lost, or stolen.
- **Possible values:**

  - `Damaged`
  - `Expired`
  - `Lost`
  - `Stolen`
