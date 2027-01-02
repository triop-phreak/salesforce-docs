---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f8e47f06f8acb8df2a6dca690a92011f1e76604d8522370b9075201a5678b85
title: commercestoretax.ClassTaxesResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/ClassTaxesResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0900a34894d46add2556caa15edc72aaf632a8126c346ab69124d35461adfec8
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

### `global getTotalTaxAmount()`

Get 'ClassTaxesResponse.TotalTaxAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalTaxAmount(Decimal totalTaxAmount)`

Set 'ClassTaxesResponse.TotalTaxAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getTotalAmount()`

Get 'ClassTaxesResponse.TotalAmount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setTotalAmount(Decimal totalAmount)`

Set 'ClassTaxesResponse.TotalAmount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getStoreTaxesInfo()`

Returns the StoreTaxesInfo representation return [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

### `global setTaxesInfo(StoreTaxesInfo taxesInfo)`

Sets the StoreTaxesInfo representation

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getProductsIds()`

Returns the list of ProductId return [ProductIdCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ProductIdCollection.md)

### `global removeProductId(String productId)`

Removes one element from a list of ProductId

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addProductId(String productId)`

Adds one element from a list of ProductId

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

---
