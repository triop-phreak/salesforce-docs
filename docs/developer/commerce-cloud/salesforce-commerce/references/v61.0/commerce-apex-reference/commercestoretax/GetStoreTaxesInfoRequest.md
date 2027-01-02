---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c620e77b91b2a4523f3091efb42712889097280a001dad5960f5f72f7405735
title: commercestoretax.GetStoreTaxesInfoRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/GetStoreTaxesInfoRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/GetStoreTaxesInfoRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dfe994fe4c75dbd643ba627e577f9b517024e9ce855fbe9472f57efeb9120e4
products:
  - B2B Commerce
---
# commercestoretax.GetStoreTaxesInfoRequest

Request class for GetStoreTaxesInfo API invocation.

## Constructors

### `global GetStoreTaxesInfoRequest()`

Constructor for `GetStoreTaxesInfoRequest` object. No-Arg Constructor.

---

## Methods

### `global getWebStoreId()`

Get 'GetStoreTaxesInfoRequest.WebStoreId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setWebStoreId(String webStoreId)`

Set 'GetStoreTaxesInfoRequest.WebStoreId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getAccountId()`

Get 'GetStoreTaxesInfoRequest.AccountId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setAccountId(String accountId)`

Set 'GetStoreTaxesInfoRequest.AccountId'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global setShipToAddress(Address shipToAddress)`

Sets the Ship-to-Address representation

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getShipToAddress()`

Returns the Ship-to-Address representation return [commercestoretax.Address](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Address.md)

### `global getProductIds()`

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

### `global hashCode()`

---
