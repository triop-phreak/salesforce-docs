---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80af0a108da695dfb0d50c2659c86c857d5d3091e1baebb262c74ed9e97df4bb
title: commercestoretax.GetStoreTaxesInfoRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestoretax/GetStoreTaxesInfoRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/GetStoreTaxesInfoRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f69514d135d3ac1ddfc3f11d11a0fe2567694e6db7b70e6ad78dc03f63bff9ed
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

### `global String getWebStoreId()`

Get 'GetStoreTaxesInfoRequest.WebStoreId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setWebStoreId(String webStoreId)`

Set 'GetStoreTaxesInfoRequest.WebStoreId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getAccountId()`

Get 'GetStoreTaxesInfoRequest.AccountId'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setAccountId(String accountId)`

Set 'GetStoreTaxesInfoRequest.AccountId'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setShipToAddress(Address shipToAddress)`

Sets the Ship-to-Address representation

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Address getShipToAddress()`

Returns the Ship-to-Address representation return [commercestoretax.Address](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Address.md)

### `global ProductIdCollection getProductIds()`

Returns the list of ProductId return [ProductIdCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ProductIdCollection.md)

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

### `global Integer hashCode()`

---
