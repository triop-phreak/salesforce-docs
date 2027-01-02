---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 330f5979ed55fa2cb72c9347b81bc5c8a6deda16f2990f836cb6698b4f7c9753
title: commerce_inventory.InventoryCheckItemAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commerce_inventory/InventoryCheckItemAvailability.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryCheckItemAvailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8043ffefd0cdb9787c864aa1cf052ad925ea179ed82ec79948cea376a8ccee3e
products:
  - B2B Commerce
---
# commerce_inventory.InventoryCheckItemAvailability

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
