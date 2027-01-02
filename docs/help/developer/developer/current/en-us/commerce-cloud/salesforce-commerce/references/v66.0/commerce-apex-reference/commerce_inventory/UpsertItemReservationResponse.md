---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eff07af854119ca2f82cf94186c21295bac08b06defcad6c0e03771d4dd70c69
title: commerce_inventory.UpsertItemReservationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/commerce_inventory/UpsertItemReservationResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/UpsertItemReservationResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a0e31c5f33c5161efc7c7ff7bd12b5f176ec9709cc82eab11530cbf5e29332d
products:
  - B2B Commerce
---
# commerce_inventory.UpsertItemReservationResponse

## Constructors

### `global UpsertItemReservationResponse()`

Instantiates a new Upsert item reservation response. Including the java reference Dto

---

## Methods

### `global Double getQuantity()`

Gets quantity.

#### Returns

| Type     | Description  |
| -------- | ------------ |
| `Double` | the quantity |

### `global void setQuantity(Double quantity)`

Sets quantity.

#### Parameters

| Param      | Description  |
| ---------- | ------------ |
| `quantity` | the quantity |

### `global ID getReservedAtLocationId()`

Gets reserved at location id.

#### Returns

| Type | Description                 |
| ---- | --------------------------- |
| `ID` | the reserved at location id |

### `global void setReservedAtLocationId(ID reservedAtLocationId)`

Sets reserved at location id.

#### Parameters

| Param                  | Description                 |
| ---------------------- | --------------------------- |
| `reservedAtLocationId` | the reserved at location id |

### `global String getErrorCode()`

Gets error code.

#### Returns

| Type     | Description    |
| -------- | -------------- |
| `String` | the error code |

### `global void setErrorCode(String errorCode)`

Sets error code.

#### Parameters

| Param       | Description    |
| ----------- | -------------- |
| `errorCode` | the error code |

### `global String getErrorMessage()`

Gets error message.

#### Returns

| Type     | Description       |
| -------- | ----------------- |
| `String` | the error message |

### `global void setErrorMessage(String errorMessage)`

Sets error message.

#### Parameters

| Param          | Description       |
| -------------- | ----------------- |
| `errorMessage` | the error message |

### `global ID getItemReservationSourceId()`

Gets item reservation source id.

#### Returns

| Type | Description                    |
| ---- | ------------------------------ |
| `ID` | the item reservation source id |

### `global void setItemReservationSourceId(ID itemReservationSourceId)`

Sets item reservation source id.

#### Parameters

| Param                     | Description                    |
| ------------------------- | ------------------------------ |
| `itemReservationSourceId` | the item reservation source id |

### `global ID getProductId()`

Gets product id.

#### Returns

| Type | Description    |
| ---- | -------------- |
| `ID` | the product id |

### `global void setProductId(ID productId)`

Sets product id.

#### Parameters

| Param       | Description    |
| ----------- | -------------- |
| `productId` | the product id |

### `global List<UpsertItemReservationResponse> getAssociatedProducts()`

Get associated products.

#### Returns

| Type                                  | Description                     |
| ------------------------------------- | ------------------------------- |
| `List<UpsertItemReservationResponse>` | the list of associated products |

### `global void setAssociatedProducts(List<UpsertItemReservationResponse> associatedProducts)`

Sets associated products.

#### Parameters

| Param        | Description |
| ------------ | ----------- |
| `associated` | products    |

---
