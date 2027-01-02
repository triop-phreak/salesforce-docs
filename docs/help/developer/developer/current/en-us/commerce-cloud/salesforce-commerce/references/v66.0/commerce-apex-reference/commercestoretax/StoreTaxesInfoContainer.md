---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c47b786cf44b91f555964e20bd9529e98a9e10ede845598a0cc2d38b08a0048
title: commercestoretax.StoreTaxesInfoContainer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/commercestoretax/StoreTaxesInfoContainer.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfoContainer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 545705e98d51e4def3dc240292db582cfd1f5e17c1dabd2e890b3c75527e85f4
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

### `global Boolean getSuccess()`

Returns `true` if the execution is successful , `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global StoreTaxesInfoCollection getStoreTaxesInfoList()`

Returns the list of StoreTaxesInfo return [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

### `global void removeStoreTaxesInfo(StoreTaxesInfo storeTaxesInfo)`

Removes one element from a list of StoreTaxesInfo

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addStoreTaxesInfo(StoreTaxesInfo storeTaxesInfo)`

Adds one element from a list of StoreTaxesInfo

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getErrorMessage()`

Get 'StoreTaxesInfoContainer.ErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getLocalizedErrorMessage()`

Get 'StoreTaxesInfoContainer.LocalizedErrorMessage'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global String getErrorCode()`

Get 'StoreTaxesInfoContainer.ErrorCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setError(String errorMessage, String localizedErrorMessage)`

Set 'StoreTaxesInfoContainer.Error' based on errorMessage and localizedErrorMessage

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Integer hashCode()`

### `global Boolean equals(Object obj)`

---
