---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57c3227273a949af4c9c70867ad119f2b9e27738d836266a6ad2436984b378dc
title: commercestoretax.GetStoreTaxesInfoResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/commercestoretax/GetStoreTaxesInfoResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/GetStoreTaxesInfoResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e67182b4d2ce5c8e7614d0592a08305257e1db597e5072b8b476060ed0dfeba
products:
  - B2B Commerce
---
# commercestoretax.GetStoreTaxesInfoResponse

Response class representation for GetStoreTaxesInfo API invocation.

## Constructors

### `global GetStoreTaxesInfoResponse(commercestoretax localeType)`

Constructor for `GetStoreTaxesInfoResponse` object. All arguments are required.

#### Parameters

| Param        | Description                                                  |
| ------------ | ------------------------------------------------------------ |
| `localeType` | Initial value for `GetStoreTaxesInfoResponse.TaxLocaleType`. |

---

## Methods

### `global String getTaxLocaleType()`

Get 'GetStoreTaxesInfoResponse.TaxLocaleType'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxLocaleType(TaxLocaleType localeType)`

Set 'GetStoreTaxesInfoResponse.TaxLocaleType'.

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

Get 'GetStoreTaxesInfoResponse.ErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getLocalizedErrorMessage()`

Get 'GetStoreTaxesInfoResponse.LocalizedErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getErrorCode()`

Get 'GetStoreTaxesInfoResponse.ErrorCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setError(String errorMessage, String localizedErrorMessage)`

Set 'GetStoreTaxesInfoResponse.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Map<String,StoreTaxesInfoContainer> getTaxesInfo()`

Returns the map having TaxesInfo &lt;K,V&gt; as &lt;String, StoreTaxesInfoContainer&gt; return [TaxInfoCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfoCollection.md)

### `global void removeTaxesInfo(String productId)`

Removes the value from the map having key as 'productId'

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addTaxesInfo(String productId, StoreTaxesInfoContainer taxesInfo)`

Adds the value to the map having key as 'productId' and value as 'taxesInfo'

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer hashCode()`

### `global Boolean equals(Object obj)`

---
