---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64935165e99ac5f49eb1c5a5e095116bbbe8df4e483ea1b92dd044af219d069b
title: commercestoretax.CalculateTaxesRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commercestoretax/CalculateTaxesRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1455d0dd4e947e8a81e0c35b6e1c166bf7b057cf0c1d5bf62718ba748918a1ee
products:
  - B2B Commerce
---
# commercestoretax.CalculateTaxesRequest

Request class for CalculateTaxesRequest API invocation.

## Constructors

### `global CalculateTaxesRequest()`

Constructor for `CalculateTaxesRequest` object. No-Arg Constructor.

---

## Methods

### `global getEffectiveAccountId()`

Get 'CalculateTaxesRequest.EffectiveAccountId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setEffectiveAccountId(String effectiveAccountId)`

Set 'CalculateTaxesRequest.EffectiveAccountId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getWebstoreId()`

Get 'CalculateTaxesRequest.WebstoreId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setWebstoreId(String webstoreId)`

Set 'CalculateTaxesRequest.WebstoreId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getCurrencyIsoCode()`

Get 'CalculateTaxesRequest.CurrencyIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setCurrencyIsoCode(String currencyIsoCode)`

Set 'CalculateTaxesRequest.CurrencyIsoCode'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getCalculatebyTaxClass()`

Returns `true` if taxes are to be calculated based on tax class, `false` otherwise.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Boolean |             |

### `global setCalculatebyTaxClass(Boolean calculatebyTaxClass)`

Sets `true` if taxes are to be calculated based on tax class, `false` otherwise.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getLineItemGroups()`

Returns the list of CalculateTaxesRequestItemGroup return [commercestoretax.CalculateTaxesRequestItemGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestItemGroup.md)

### `global removeCalculateTaxesRequestItemGroup(CalculateTaxesRequestItemGroup lineItemGroupsToRemove)`

Removes one element from a list of CalculateTaxesRequestItemGroup

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addCalculateTaxesRequestItemGroup(CalculateTaxesRequestItemGroup lineItemGroupsToAdd)`

Adds one element from a list of CalculateTaxesRequestItemGroup

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---
