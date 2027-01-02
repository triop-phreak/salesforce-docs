---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 592980499249ac14dd25dc0d4bdd985e5b67ebbe799f3c753a6170df0d0d0e55
title: commercestoretax.GetStoreTaxesInfoResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/GetStoreTaxesInfoResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/GetStoreTaxesInfoResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bec8ea8a895d475039aac5ca9a3cb221894fa688f4caff95c8fcbd898a1a962c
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

### `global getTaxLocaleType()`

Get 'GetStoreTaxesInfoResponse.TaxLocaleType'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setTaxLocaleType(TaxLocaleType localeType)`

Set 'GetStoreTaxesInfoResponse.TaxLocaleType'.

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

Get 'GetStoreTaxesInfoResponse.ErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getLocalizedErrorMessage()`

Get 'GetStoreTaxesInfoResponse.LocalizedErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getErrorCode()`

Get 'GetStoreTaxesInfoResponse.ErrorCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setError(String errorMessage, String localizedErrorMessage)`

Set 'GetStoreTaxesInfoResponse.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTaxesInfo()`

Returns the map having TaxesInfo &lt;K,V&gt; as &lt;String, StoreTaxesInfoContainer&gt; return [TaxInfoCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfoCollection.md)

### `global removeTaxesInfo(String productId)`

Removes the value from the map having key as 'productId'

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addTaxesInfo(String productId, StoreTaxesInfoContainer taxesInfo)`

Adds the value to the map having key as 'productId' and value as 'taxesInfo'

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global hashCode()`

### `global equals(Object obj)`

---
