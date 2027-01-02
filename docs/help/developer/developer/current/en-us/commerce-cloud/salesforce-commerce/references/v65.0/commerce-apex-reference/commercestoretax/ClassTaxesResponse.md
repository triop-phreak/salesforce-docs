---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1ce65a02f4d8522bbeebd4e3d67b69b452f566d427096dd92ad421232f941e6
title: commercestoretax.ClassTaxesResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/commercestoretax/ClassTaxesResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e964f779ec4482cdac784a62010ce550b66a561897e893ffc345bbaabe29f91
products:
  - B2B Commerce
---
# commercestoretax.ClassTaxesResponse

Apex class representation for ClassTaxesResponse

## Constructors

### `global ClassTaxesResponse()`

Constructor for `ClassTaxesResponse` object. No-Arg Constructor.

---

## Methods

### `global Decimal getTotalTaxAmount()`

Get 'ClassTaxesResponse.TotalTaxAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalTaxAmount(Decimal totalTaxAmount)`

Set 'ClassTaxesResponse.TotalTaxAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getTotalAmount()`

Get 'ClassTaxesResponse.TotalAmount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setTotalAmount(Decimal totalAmount)`

Set 'ClassTaxesResponse.TotalAmount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global StoreTaxesInfo getStoreTaxesInfo()`

Returns the StoreTaxesInfo representation return [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

### `global void setTaxesInfo(StoreTaxesInfo taxesInfo)`

Sets the StoreTaxesInfo representation

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ProductIdCollection getProductsIds()`

Returns the list of ProductIds.

### `global void removeProductId(String productId)`

Removes one element from a list of ProductId

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addProductId(String productId)`

Adds one element from a list of ProductId

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

---
