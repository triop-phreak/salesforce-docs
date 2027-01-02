---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36275dd14261b3ae66dc1e982cedceaf9a5ed7d51efb6e5e5ba51dd17ed865ed
title: commercestoretax.CalculateTaxesResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/CalculateTaxesResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db0e6049142a149077d8cc1401c5538f1b898d44daf22d24633851c344be5cdb
products:
  - B2B Commerce
---
# commercestoretax.CalculateTaxesResponse

Response class representation for CalculateTaxesResponse API invocation.

## Constructors

### `global CalculateTaxesResponse(commercestoretax localeType)`

Constructor for `CalculateTaxesResponse` object. All arguments are required.

#### Parameters

| Param        | Description                                               |
| ------------ | --------------------------------------------------------- |
| `localeType` | Initial value for `CalculateTaxesResponse.TaxLocaleType`. |

---

## Methods

### `global getTaxLocaleType()`

Get 'CalculateTaxesResponse.TaxLocaleType'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setTaxLocaleType(TaxLocaleType localeType)`

Set 'CalculateTaxesResponse.TaxLocaleType'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTotalTaxAmount()`

Get 'CalculateTaxesResponse.TotalTaxAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalTaxAmount(Decimal totalTaxAmount)`

Set 'CalculateTaxesResponse.TotalTaxAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getLineItems()`

Returns the list of CalculateTaxesResponseLineItem return [commercestoretax.CalculateTaxesResponseLineItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesResponseLineItem.md)

### `global removeCalculateTaxesResponseLineItem(CalculateTaxesResponseLineItem lineItemToRemove)`

Removes one element from a list of CalculateTaxesResponseLineItem

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addCalculateTaxesResponseLineItem(CalculateTaxesResponseLineItem lineItemToAdd)`

Adds one element from a list of CalculateTaxesResponseLineItem

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getClassTaxesResponse()`

Returns the list of ClassTaxesResponse return [commercestoretax.ClassTaxesResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.md)

### `global removeClassTaxItem(ClassTaxesResponse itemToRemove)`

Removes one element from a list of ClassTaxesResponse

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addClassTaxItem(ClassTaxesResponse itemToAdd)`

Adds one element from a list of ClassTaxesResponse

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getSuccess()`

Returns `true` if the execution is successful , `false` otherwise.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Boolean |             |

### `global getErrorMessage()`

Get 'CalculateTaxesResponse.ErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getLocalizedErrorMessage()`

Get 'CalculateTaxesResponse.LocalizedErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getErrorCode()`

Get 'CalculateTaxesResponse.ErrorCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setError(String errorMessage, String localizedErrorMessage)`

Set 'CalculateTaxesResponse.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---
