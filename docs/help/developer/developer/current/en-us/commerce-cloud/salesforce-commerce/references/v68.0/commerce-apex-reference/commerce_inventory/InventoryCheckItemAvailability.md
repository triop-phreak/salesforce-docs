---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcf678a5017c289c8f48750b5bbbb42cbb3b5bb2d20d34890e5551d856fd3560
title: commerce_inventory.InventoryCheckItemAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/commerce_inventory/InventoryCheckItemAvailability.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryCheckItemAvailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdb31fcc7896e263ec7b29e989e199c3a653859b571a9d072c3b3be47e9e57cc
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

Gets product ID.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` | product ID. |

### `global Double getOnHand()`

Gets on hand.

#### Returns

| Type     | Description  |
| -------- | ------------ |
| `Double` | The on hand. |

### `global Double getAvailableToFulfill()`

Gets available to fulfill.

#### Returns

| Type     | Description           |
| -------- | --------------------- |
| `Double` | Available to fulfill. |

### `global Double getAvailableToOrder()`

Gets available to order.

#### Returns

| Type     | Description         |
| -------- | ------------------- |
| `Double` | Available to order. |

### `global ID getLocationSourceId()`

Gets location source ID.

#### Returns

| Type | Description         |
| ---- | ------------------- |
| `ID` | Location source ID. |

### `global String getLocationSourceType()`

Gets inventory source type possible values: `Location` or `LocationGroup`. Returns an error if any other value is provided.

#### Returns

| Type     | Description        |
| -------- | ------------------ |
| `String` | Location source ID |

### `global Double getQuantityToCheck()`

Gets quantity to check.

#### Returns

| Type     | Description        |
| -------- | ------------------ |
| `Double` | Quantity to check. |

### `global String getInventoryDimension()`

Gets inventory dimension possible values: `OnHand`, `AvailableToFulfill`, `AvailableToOrder`. Returns an error if any other value is provided.

#### Returns

| Type     | Description          |
| -------- | -------------------- |
| `String` | Inventory dimension. |

### `global Boolean isAvailable()`

Gets is available.

#### Returns

| Type      | Description   |
| --------- | ------------- |
| `Boolean` | Is available. |

### `global void setAvailable(Boolean available)`

Sets is available.

#### Parameters

| Param | Description |
| ----- | ----------- |
| `Is`  | Available.  |

### `global String getErrorMessage()`

Gets error message.

#### Returns

| Type     | Description    |
| -------- | -------------- |
| `String` | Error message. |

### `global void setErrorMessage(String errorMessage)`

Sets error message.

#### Parameters

| Param   | Description |
| ------- | ----------- |
| `error` | Message.    |

### `public Integer hashCode()`

### `public Boolean equals(Object other)`

---
