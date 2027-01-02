---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 213a6950c883a21861a0b8c61ef2b88fb26d1683cfad42c5e5e66386951e4447
title: commercestorepricing.TransactionalPricingResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestorepricing/TransactionalPricingResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d37d52adb89f609522a25525b8cd748278740cf2ed50fd07e64208262285f09c
products:
  - B2B Commerce
---
# commercestorepricing.TransactionalPricingResponse

Class that represents the output of the transactional pricing API callout.

## Constructors

### `global TransactionalPricingResponse(Decimal totalListPrice, Decimal totalProductAmount, Decimal totalAdjustmentAmount, Decimal totalAmount, String currencyIsoCode)`

Constructs TransactionalPricingResponse using product information by delegating the call to internal java class

---

## Methods

### `global getTotalListPrice()`

Retrieves the header level list price which is the sum of list prices of all products. List price of a product is computed by multiplying list price and quantity.

#### Returns

| Type    | Description                          |
| ------- | ------------------------------------ |
| Decimal | Total list price of all the products |

### `global setTotalListPrice(Decimal totalListPrice)`

Sets the header level list price

#### Parameters

| Param            | Description             |
| ---------------- | ----------------------- |
| `totalListPrice` | header level list price |

### `global getTotalProductAmount()`

Retrieves the header level product amount which is sum of all negotiated prices multiplied by quantity

#### Returns

| Type    | Description                                         |
| ------- | --------------------------------------------------- |
| Decimal | sum of all negotiated prices multiplied by quantity |

### `global setTotalProductAmount(Decimal totalProductAmount)`

Sets the header level product amount

#### Parameters

| Param                | Description                 |
| -------------------- | --------------------------- |
| `totalProductAmount` | header level product amount |

### `global getTotalAdjustmentAmount()`

Retrieves the header level adjustment amount which is computed by multiplying product unit price, qty and adjustment value.

#### Returns

| Type    | Description                                                              |
| ------- | ------------------------------------------------------------------------ |
| Decimal | sum of all negotiated prices multiplied by quantity and adjustment value |

### `global setTotalAdjustmentAmount(Decimal totalAdjustmentAmount)`

Sets the header level adjustment amount

#### Parameters

| Param                   | Description                    |
| ----------------------- | ------------------------------ |
| `totalAdjustmentAmount` | header level adjustment amount |

### `global getTotalAmount()`

Retrieves total price of the product with adjustment amount at header level

#### Returns

| Type    | Description                                                       |
| ------- | ----------------------------------------------------------------- |
| Decimal | Total price of the product with adjustment amount at header level |

### `global setTotalAmount(Decimal totalAmount)`

Sets total amount including adjustment amount at header level

#### Parameters

| Param         | Description                              |
| ------------- | ---------------------------------------- |
| `totalAmount` | Total amount including adjustment amount |

### `global isSuccess()`

Returns true if there are no errors in fetching the prices

#### Returns

| Type    | Description                                                         |
| ------- | ------------------------------------------------------------------- |
| Boolean | True if there are no errors in fetching the prices, false otherwise |

### `global getCurrencyIsoCode()`

Returns currency ISO code

#### Returns

| Type   | Description       |
| ------ | ----------------- |
| String | Currency ISO code |

### `global setCurrencyIsoCode(String currencyIsoCode)`

Sets currency ISO code for this Pricing Response

#### Parameters

| Param             | Description       |
| ----------------- | ----------------- |
| `currencyIsoCode` | Currency ISO Code |

### `global getErrorMessage()`

Retrieves error message in case of errors when fetching the pricing information

#### Returns

| Type   | Description   |
| ------ | ------------- |
| String | Error message |

### `global getLocalizedErrorMessage()`

Retrieves localized error message in case of errors when fetching the pricing information

#### Returns

| Type   | Description             |
| ------ | ----------------------- |
| String | Localized error message |

### `global getErrorCode()`

Returns error code in case of errors when fetching the pricing information

#### Returns

| Type   | Description |
| ------ | ----------- |
| String | Error code  |

### `global setError(String errorMessage, String localizedErrorMessage)`

Sets error message and localized error message

#### Parameters

| Param                   | Description             |
| ----------------------- | ----------------------- |
| `errorMessage`          | Error message           |
| `localizedErrorMessage` | Localized error message |

### `global getTxnPricingResponseItems()`

Retrieves the list of [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) by delegating the call to internal java class

#### Returns

| Type                             | Description                                    |
| -------------------------------- | ---------------------------------------------- |
| TxnPricingResponseItemCollection | list of TxnPricingResponseItems in the request |

### `global removeTxnPricingResponseItem(TransactionalPricingResponseItem txnPricingResponseItem)`

Removes a [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) from the list by delegating the call to internal java class

#### Parameters

| Param                    | Description                                                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `txnPricingResponseItem` | [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) to remove from the list |

### `global addTxnPricingResponseItem(TransactionalPricingResponseItem txnPricingResponseItem)`

Adds a [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) from the list by delegating the call to internal java class

#### Parameters

| Param                    | Description                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `txnPricingResponseItem` | [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) to add to the list |

---
