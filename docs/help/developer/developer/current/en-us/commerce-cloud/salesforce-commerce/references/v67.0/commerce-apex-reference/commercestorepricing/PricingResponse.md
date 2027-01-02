---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e27cff9d8f2d99e69ccd2f56d86ad1ab69b1f3dc9f21300eaa6b3acd663d2443
title: commercestorepricing.PricingResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestorepricing/PricingResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d114230b32a4ee0459fab7907c68fa263edfeed21d58128dae5afd21df687339
products:
  - B2B Commerce
---
# commercestorepricing.PricingResponse

Class that represents the output of the customer pricing API callout.

## Constructors

### `global PricingResponse(String currencyIsoCode)`

Constructs PricingResponse by delegating the call to internal java class

---

## Methods

### `global isSuccess()`

Checks if there are no errors in fetching the pricing information

#### Returns

| Type    | Description                                                                      |
| ------- | -------------------------------------------------------------------------------- |
| Boolean | True if there are no errors in fetching the pricing information, false otherwise |

### `global getCurrencyIsoCode()`

Returns currency ISO code

#### Returns

| Type   | Description       |
| ------ | ----------------- |
| String | Currency ISO code |

### `global setCurrencyIsoCode(String currencyIsoCode)`

Set currency ISO code for this Pricing Response

#### Parameters

| Param             | Description       |
| ----------------- | ----------------- |
| `currencyIsoCode` | Currency ISO Code |

### `global getErrorMessage()`

Retrieves error message in case of errors in fetching the pricing information

#### Returns

| Type   | Description   |
| ------ | ------------- |
| String | Error message |

### `global getLocalizedErrorMessage()`

Retrieves localized error message in case of errors in fetching the pricing information

#### Returns

| Type   | Description             |
| ------ | ----------------------- |
| String | Localized error message |

### `global getErrorCode()`

Returns error code in case of errors while fetching the pricing information

#### Returns

| Type   | Description |
| ------ | ----------- |
| String | Error code  |

### `global setError(String errorMessage, String localizedErrorMessage)`

Set error message and localized error message

#### Parameters

| Param                   | Description             |
| ----------------------- | ----------------------- |
| `errorMessage`          | Error message           |
| `localizedErrorMessage` | Localized error message |

### `global getPricingResponseItems()`

Retrieves the list of [commercestorepricing.PricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItem.md) by delegating the call to internal java class

#### Returns

| Type                          | Description                                  |
| ----------------------------- | -------------------------------------------- |
| PricingResponseItemCollection | list of PricingResponseItems in the response |

### `global removePricingResponseItem(PricingResponseItem pricingResponseItem)`

Removes an item from the list of response items by delegating the call to internal java class

#### Parameters

| Param                 | Description                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| `pricingResponseItem` | [commercestorepricing.PricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItem.md) to remove from the list of response items |

### `global addPricingResponseItem(PricingResponseItem pricingResponseItem)`

Adds an item to list of response items by delegating the call to internal java class

#### Parameters

| Param                 | Description                                                                                               |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| `pricingResponseItem` | [commercestorepricing.PricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItem.md) to add to the list of response items |

---
