---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7269fbea31be0f9fe163e24b20f457b1cce7b9f276600ad9ec952c9432d4c262
title: ProductBatchItemQuantityDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productbatchitemquantitydtl.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productbatchitemquantitydtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16d3388ba6604c1f22b34308e12c618b72849564a67bc7d2729dcb52af74c05f
products:
  - Manufacturing
---

# ProductBatchItemQuantityDtl

Represents information about unusable units within a product batch item, recording the quantity affected and the specific reason for unusability, such as damaged, expired, lost, or stolen. Helps the distributor's operations team track batch-level stock that must be set aside for write-offs, returns, or disposal rather than allocated to orders. This object is available in API version 68.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the Product Batch Item Unusable Quantity Detail.

### ProductBatchItemId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The Product Batch Item associated with the Product Batch Item Unusable Quantity Detail.

  This field is a relationship field.

- **Relationship Name**: ProductBatchItem
- **Relationship Type**: Master-detail
- **Refers To**: ProductBatchItem (the master object)

### ProductItemState

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The state of the product items for which the quantity is recorded.
- **Possible values**:

  - `Unusable`

### Quantity

- **Type**: double
- **Properties**: Filter, Sort
- **Description**: The quantity of the product batch items.

### Type

- **Type**: picklist
- **Properties**: Filter, Group, Sort
- **Description**: The physical state of the product batch items, such as damaged or expired.
