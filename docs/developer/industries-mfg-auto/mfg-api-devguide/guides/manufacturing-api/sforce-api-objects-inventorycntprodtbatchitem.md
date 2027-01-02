---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d34604a2cb69d4587afab12202072c9c585d92162c3325a79043441aae14330f
title: InventoryCntProdtBatchItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inventorycntprodtbatchitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycntprodtbatchitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a78435bdce919008cdc089e3296e76aa2b778ece442986ec156ab4ac742a41ef
products:
  - Manufacturing
---

# InventoryCntProdtBatchItem

Represents the inventory count of a batch of a product at a location. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

The `ExpectedUnusableQuantity` and `ActualUnusableQuantity` fields are available only if Inventory Count, Inventory Batch Management, and Inventory Management for Unusable Quantity are enabled in your Salesforce org.

## Fields

### InventoryCountAssessment

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Inventory count assessment associated with the inventory count product batch item.

### ProductBatchItem

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Product batch item associated with the inventory count product batch item.
- **Relationship Type**: Lookup
- **Refers To**: ProductBatchItem

### InventoryCountProductItem

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Inventory count product item associated with the inventory count product batch item.
- **Relationship Type**: Lookup
- **Refers To**: InventoryCountProductItem

### Assignee

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Person who counts the inventory.
- **Relationship Type**: Lookup
- **Refers To**: User, Contact

### ActualStartDate

- **Type**: dateTime
- **Properties**: Create, Filter, Group, Sort
- **Description**: Actual start date and time for counting the batch's inventory.

### ActualEndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Group, Sort
- **Description**: Actual end date and time for counting the batch's inventory.

### IsBlindCount

- **Type**: boolean
- **Properties**: Create, Filter, Group, Sort
- **Description**: Indicates whether the expected inventory quantity is visible to the assignee during inventory counting (true) or not (false).

### ActualQuantity

- **Type**: double
- **Properties**: Create, Filter, Group, Sort
- **Description**: Actual quantity of the batch's inventory.

### ExpectedQuantity

- **Type**: double
- **Properties**: Create, Filter, Group, Sort
- **Description**: Expected quantity of the batch's inventory.

### ExpectedUnusableQuantity

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Unusable quantity expected to be found during this count. The system captures this value from the unusable quantity recorded on the product batch item when the count schedule is created.

### ActualUnusableQuantity

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Total unusable quantity found during this count. The system rolls up this value from the unusable quantity detail records, or from the count of unusable serials for serialized batch products.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort
- **Description**: Status of inventory count product batch item.

### DiscrepancyReasonType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort
- **Description**: Specifies the type of reason for discrepancy between actual quantity and expected quantity.

### Comment

- **Type**: string
- **Properties**: Create, Filter, Group, Sort
- **Description**: Comment, note, or instruction that gives additional context for the count of the batch's inventory.

### IsSerializedProduct

- **Type**: boolean
- **Properties**: Create, Filter, Group, Sort
- **Description**: Indicates whether the product being counted is serialized (true) or not (false).

### ProductionBatch

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Production batch associated with the inventory count product batch item.
- **Relationship Type**: Lookup
- **Refers To**: ProductionBatch

### Product

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Product associated with the inventory count product batch item.
- **Relationship Type**: Lookup
- **Refers To**: product2

### ProductItem

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Product item associated with the inventory count product batch item.
- **Relationship Type**: Lookup
- **Refers To**: ProductItem

### LocationOwner

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Owner of the location associated with the inventory count product batch item.
- **Relationship Type**: Lookup
- **Refers To**: User, UserGroup

### Location

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Location associated with the inventory count product batch item.
- **Relationship Type**: Lookup
- **Refers To**: Location

### DiscrepancyInQuantity

- **Type**: boolean
- **Properties**: Create, Filter, Group, Sort
- **Description**: Indicates whether there's a discrepancy between the actual quantity and the expected quantity (true) or not (false).
