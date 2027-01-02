---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac473fae5f74a9c3110abe17832edea52f51417e1ec5ef4cb44d252cfdee439b
title: commerce_inventory.InventoryCheckItemAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commerce_inventory/InventoryCheckItemAvailability.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryCheckItemAvailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da3285d85ec55fbd123d3509a7897c5f5409548bee119cb4e271bf24a7526cc5
products:
  - B2B Commerce
---
# commerce_inventory.InventoryCheckItemAvailability
## Methods
### `global ID getProductId()`

Gets product id.

#### Returns

|Type|Description|
|---|---|
|`ID`|product id|

### `global Double getOnHand()`

Gets on hand.

#### Returns

|Type|Description|
|---|---|
|`Double`|the on hand|

### `global Double getAvailableToFulfill()`

Gets available to fulfill.

#### Returns

|Type|Description|
|---|---|
|`Double`|available to fulfill|

### `global Double getAvailableToOrder()`

Gets available to order.

#### Returns

|Type|Description|
|---|---|
|`Double`|available to order|

### `global ID getLocationSourceId()`

Gets location source id.

#### Returns

|Type|Description|
|---|---|
|`ID`|location source id.|

### `global String getLocationSourceType()`

Gets inventory source type Possibles values LOCATION or LOCATION_GROUP otherwise an error will be return

#### Returns

|Type|Description|
|---|---|
|`String`|location source id|

### `global Double getQuantityToCheck()`

Gets quantity to check

#### Returns

|Type|Description|
|---|---|
|`Double`|quantity to check.|

### `global String getInventoryDimension()`

Gets inventory dimension Possibles values ON_HAND, AVAILABLE_TO_FULFILL, AVAILABLE_TO_ORDER otherwise an error will be return

#### Returns

|Type|Description|
|---|---|
|`String`|inventory dimension|

### `global Boolean isAvailable()`

Gets is available.

#### Returns

|Type|Description|
|---|---|
|`Boolean`|is available.|

### `global void setAvailable(Boolean available)`

Sets Is Available

#### Parameters

|Param|Description|
|---|---|
|`Is`|Available|

### `global String getErrorMessage()`

Gets error message

#### Returns

|Type|Description|
|---|---|
|`String`|error message.|

### `global void setErrorMessage(String errorMessage)`

Sets error message

#### Parameters

|Param|Description|
|---|---|
|`error`|message|

### `public Integer hashCode()`
### `public Boolean equals(Object other)`
---
