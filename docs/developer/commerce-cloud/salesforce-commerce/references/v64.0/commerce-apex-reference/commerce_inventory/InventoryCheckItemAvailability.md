---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cfef31f30e9921c01e107ae23bba9190020df60fe15b4891b96ceb84f60ff8b
title: commerce_inventory.InventoryCheckItemAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commerce_inventory/InventoryCheckItemAvailability.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryCheckItemAvailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2edc3a87305fe207121c0dc8d2bcaa37fa19c13fd0ccd56b03aabfc5837d6d7a
products:
  - B2B Commerce
---
# commerce_inventory.InventoryCheckItemAvailability

## Constructors

### `global InventoryCheckItemAvailability(Double onHand, Double availableToFulfill, Double availableToOrder, Double quantityToCheck, String inventoryDimension, String productId, String locationSourceId, String locationSourceType)`

Constructor for InventoryCheckItemAvailability.

#### Parameters

| Param                | Description            |
| -------------------- | ---------------------- |
| `onHand`             | - on hand              |
| `availableToFulfill` | - available to fulfill |
| `availableToOrder`   | - available to order   |
| `quantityToCheck`    | - quantity to check    |
| `inventoryDimension` | - inventory dimension  |
| `productId`          | - product id           |
| `locationSourceId`   | - location source id   |
| `locationSourceType` | - location source type |

---

## Methods

### `global ID getProductId()`

Gets product id.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` | product id  |

### `global Double getOnHand()`

Gets on hand.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `Double` | the on hand |

### `global Double getAvailableToFulfill()`

Gets available to fulfill.

#### Returns

| Type     | Description          |
| -------- | -------------------- |
| `Double` | available to fulfill |

### `global Double getAvailableToOrder()`

Gets available to order.

#### Returns

| Type     | Description        |
| -------- | ------------------ |
| `Double` | available to order |

### `global ID getLocationSourceId()`

Gets location source id.

#### Returns

| Type | Description         |
| ---- | ------------------- |
| `ID` | location source id. |

### `global String getLocationSourceType()`

Gets inventory source type Possibles values LOCATION or LOCATION_GROUP otherwise an error will be return

#### Returns

| Type     | Description        |
| -------- | ------------------ |
| `String` | location source id |

### `global Double getQuantityToCheck()`

Gets quantity to check

#### Returns

| Type     | Description        |
| -------- | ------------------ |
| `Double` | quantity to check. |

### `global String getInventoryDimension()`

Gets inventory dimension Possibles values ON_HAND, AVAILABLE_TO_FULFILL, AVAILABLE_TO_ORDER otherwise an error will be return

#### Returns

| Type     | Description         |
| -------- | ------------------- |
| `String` | inventory dimension |

### `global Boolean isAvailable()`

Gets is available.

#### Returns

| Type      | Description   |
| --------- | ------------- |
| `Boolean` | is available. |

### `global void setAvailable(Boolean available)`

Sets Is Available

#### Parameters

| Param | Description |
| ----- | ----------- |
| `Is`  | Available   |

### `global String getErrorMessage()`

Gets error message

#### Returns

| Type     | Description    |
| -------- | -------------- |
| `String` | error message. |

### `global void setErrorMessage(String errorMessage)`

Sets error message

#### Parameters

| Param   | Description |
| ------- | ----------- |
| `error` | message     |

### `public Integer hashCode()`

### `public Boolean equals(Object other)`

---
