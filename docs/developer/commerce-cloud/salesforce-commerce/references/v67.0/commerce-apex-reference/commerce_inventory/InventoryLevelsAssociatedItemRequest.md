---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5599cd714853657fd80f912a734e2f328f027723895e1315533905eab2b62e6a
title: commerce_inventory.InventoryLevelsAssociatedItemRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commerce_inventory/InventoryLevelsAssociatedItemRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryLevelsAssociatedItemRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a476193e765be539ff377aea14625e795c2da6e292ef16098cc93d2a75aab82f
products:
  - B2B Commerce
---
# commerce_inventory.InventoryLevelsAssociatedItemRequest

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

### `global Double getAssociatedQuantity()`

Gets associated quantity.

#### Returns

| Type     | Description          |
| -------- | -------------------- |
| `Double` | associated quantity. |

### `global String getAssociatedQuantityScaleMethod()`

Gets associated quantity scale method.

#### Returns

| Type     | Description                       |
| -------- | --------------------------------- |
| `String` | associated quantity scale method. |

### `global List<InventoryLevelsAssociatedItemRequest> getAssociatedProducts()`

Gets associated products.

#### Returns

| Type                                         | Description              |
| -------------------------------------------- | ------------------------ |
| `List<InventoryLevelsAssociatedItemRequest>` | the associated products. |

### `public Integer hashCode()`

### `public Boolean equals(Object other)`

---
