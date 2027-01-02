---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf2ff1d128585c351acda927e3ffd7fa13d5a90a7a7459275c0465a48b73f1bd
title: commercestoretax.CalculateTaxesResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestoretax/CalculateTaxesResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca061eda0c4b9f1ade74b8834e934e62df7c9d7d31803c0cadce04a1d3d4deb8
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

### `global String getTaxLocaleType()`

Get 'CalculateTaxesResponse.TaxLocaleType'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxLocaleType(TaxLocaleType localeType)`

Set 'CalculateTaxesResponse.TaxLocaleType'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalTaxAmount()`

Get 'CalculateTaxesResponse.TotalTaxAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalTaxAmount(Decimal totalTaxAmount)`

Set 'CalculateTaxesResponse.TotalTaxAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global CalculateTaxesResponseLineItemCollection getLineItems()`

Returns the list of CalculateTaxesResponseLineItem return [commercestoretax.CalculateTaxesResponseLineItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesResponseLineItem.md)

### `global void removeCalculateTaxesResponseLineItem(CalculateTaxesResponseLineItem lineItemToRemove)`

Removes one element from a list of CalculateTaxesResponseLineItem

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addCalculateTaxesResponseLineItem(CalculateTaxesResponseLineItem lineItemToAdd)`

Adds one element from a list of CalculateTaxesResponseLineItem

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ClassTaxesResponseCollection getClassTaxesResponse()`

Returns the list of ClassTaxesResponse return [commercestoretax.ClassTaxesResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.md)

### `global void removeClassTaxItem(ClassTaxesResponse itemToRemove)`

Removes one element from a list of ClassTaxesResponse

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addClassTaxItem(ClassTaxesResponse itemToAdd)`

Adds one element from a list of ClassTaxesResponse

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean getSuccess()`

Returns `true` if the execution is successful , `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global String getErrorMessage()`

Get 'CalculateTaxesResponse.ErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getLocalizedErrorMessage()`

Get 'CalculateTaxesResponse.LocalizedErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getErrorCode()`

Get 'CalculateTaxesResponse.ErrorCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setError(String errorMessage, String localizedErrorMessage)`

Set 'CalculateTaxesResponse.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---
