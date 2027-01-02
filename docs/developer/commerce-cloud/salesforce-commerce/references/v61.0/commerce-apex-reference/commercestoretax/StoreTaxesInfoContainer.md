---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04a500e863a2d2cad10c0a7da3928960e36660e55ef0163de5d8e4457f9b6430
title: commercestoretax.StoreTaxesInfoContainer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/StoreTaxesInfoContainer.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfoContainer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe4bd80f1215989bfc2225db8e0aebb4d1e36f24dc1e1a05a7da83f1be7edd2a
products:
  - B2B Commerce
---
# commercestoretax.StoreTaxesInfoContainer

Apex class representation for Store taxes info container used in GetStoreTaxesInfo API Response..

## Constructors

### `global StoreTaxesInfoContainer()`

Constructor for `StoreTaxesInfoContainer` object. No-Arg Constructor.

---

## Methods

### `global getSuccess()`

Returns `true` if the execution is successful , `false` otherwise.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Boolean |             |

### `global getStoreTaxesInfoList()`

Returns the list of StoreTaxesInfo return [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

### `global removeStoreTaxesInfo(StoreTaxesInfo storeTaxesInfo)`

Removes one element from a list of StoreTaxesInfo

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addStoreTaxesInfo(StoreTaxesInfo storeTaxesInfo)`

Adds one element from a list of StoreTaxesInfo

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getErrorMessage()`

Get 'StoreTaxesInfoContainer.ErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getLocalizedErrorMessage()`

Get 'StoreTaxesInfoContainer.LocalizedErrorMessage'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global getErrorCode()`

Get 'StoreTaxesInfoContainer.ErrorCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setError(String errorMessage, String localizedErrorMessage)`

Set 'StoreTaxesInfoContainer.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global hashCode()`

### `global equals(Object obj)`

---
