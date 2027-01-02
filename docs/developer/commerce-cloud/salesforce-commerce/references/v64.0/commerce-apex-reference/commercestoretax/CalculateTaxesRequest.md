---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2d5f4050400c19a180aa30690ed757effc102e8d4b54d0821434c455fd2f480
title: commercestoretax.CalculateTaxesRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestoretax/CalculateTaxesRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47735c3fba5f20d79f069569ac88d99efc8dccf09b00a3fb2632d5ac19282a87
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

### `global String getEffectiveAccountId()`

Get 'CalculateTaxesRequest.EffectiveAccountId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setEffectiveAccountId(String effectiveAccountId)`

Set 'CalculateTaxesRequest.EffectiveAccountId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getWebstoreId()`

Get 'CalculateTaxesRequest.WebstoreId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setWebstoreId(String webstoreId)`

Set 'CalculateTaxesRequest.WebstoreId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getCurrencyIsoCode()`

Get 'CalculateTaxesRequest.CurrencyIsoCode'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCurrencyIsoCode(String currencyIsoCode)`

Set 'CalculateTaxesRequest.CurrencyIsoCode'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean getCalculatebyTaxClass()`

Returns `true` if taxes are to be calculated based on tax class, `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global Boolean getShouldCommit()`

Returns `true` if taxes should be committed when calculated

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global void setShouldCommit(Boolean shouldCommit)`

Set 'CalculateTaxesRequest.ShouldCommit'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Datetime getTransactionDate()`

Get the Transaction Date for the request

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global void setTransactionDate(Datetime transactionDate)`

Set 'CalculateTaxesRequest.TransactionDate'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setCalculatebyTaxClass(Boolean calculatebyTaxClass)`

Sets `true` if taxes are to be calculated based on tax class, `false` otherwise.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global CalculateTaxesRequestItemGroupCollection getLineItemGroups()`

Returns the list of CalculateTaxesRequestItemGroup return [commercestoretax.CalculateTaxesRequestItemGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestItemGroup.md)

### `global void removeCalculateTaxesRequestItemGroup(CalculateTaxesRequestItemGroup lineItemGroupsToRemove)`

Removes one element from a list of CalculateTaxesRequestItemGroup

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addCalculateTaxesRequestItemGroup(CalculateTaxesRequestItemGroup lineItemGroupsToAdd)`

Adds one element from a list of CalculateTaxesRequestItemGroup

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---
