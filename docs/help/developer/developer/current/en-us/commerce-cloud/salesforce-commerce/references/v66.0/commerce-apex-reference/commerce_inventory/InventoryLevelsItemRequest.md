---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6773f2c1527a29caa51b736e3f1e04adbcc31afd149948409bbb07cfaef7760e
title: commerce_inventory.InventoryLevelsItemRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/commerce_inventory/InventoryLevelsItemRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryLevelsItemRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c26d2978cb6127548cd7977e1f1c4533b6c2ad4a21db2e33609a4ee114d89753
products:
  - B2B Commerce
---
# commerce_inventory.InventoryLevelsItemRequest

## Constructors

### `global InventoryLevelsItemRequest(ID productId, String stockKeepingUnit, ID locationSourceId)`

Constructor for InventoryLevelsItemRequest.

#### Parameters

| Param              | Description           |
| ------------------ | --------------------- |
| `productId`        | - product id.         |
| `stockKeepingUnit` | - stock keeping unit. |
| `locationSourceId` | - location source id. |

---

## Methods

### `global ID getProductId()`

Gets product id.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` | product id  |

### `global String getStockKeepingUnit()`

Gets stock keeping unit.

#### Returns

| Type     | Description        |
| -------- | ------------------ |
| `String` | stock keeping unit |

### `global ID getLocationSourceId()`

Gets location source id.

#### Returns

| Type | Description         |
| ---- | ------------------- |
| `ID` | location source id. |

### `global List<InventoryLevelsAssociatedItemRequest> getAssociatedProducts()`

Gets associated products.

#### Returns

| Type                                         | Description              |
| -------------------------------------------- | ------------------------ |
| `List<InventoryLevelsAssociatedItemRequest>` | the associated products. |

### `public Integer hashCode()`

### `public Boolean equals(Object other)`

---
