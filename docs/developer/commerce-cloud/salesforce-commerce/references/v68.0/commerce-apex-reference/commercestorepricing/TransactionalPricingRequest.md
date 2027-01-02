---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f98a2527316a5dc9045fc1dc1c992218efced9f156506b584783968acf8845e
title: commercestorepricing.TransactionalPricingRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/commercestorepricing/TransactionalPricingRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1267616f4c80df123fbe15d036276cd52cee0dd4d39b70f642d116e4baba6ed
products:
  - B2B Commerce
---
# commercestorepricing.TransactionalPricingRequest

Class that holds the request that is made to the pricing resolution service to get the transactional prices for a range of products.

## Constructors

### `global TransactionalPricingRequest()`

Constructs a new TransactionalPricingRequest object.

---

## Methods

### `global getWebStoreId()`

Returns the Webstore Id

#### Returns

| Type   | Description             |
| ------ | ----------------------- |
| String | The Id of the Webstore. |

### `global getEffectiveAccountId()`

Returns the effective account Id of the buyer set in the request

#### Returns

| Type   | Description                            |
| ------ | -------------------------------------- |
| String | The effective account Id of the buyer. |

### `global getCurrencyIsoCode()`

Returns the currency ISO code set in the request.

#### Returns

| Type   | Description                                                                 |
| ------ | --------------------------------------------------------------------------- |
| String | ISO code of currency in which you want to retrieve the price of the product |

### `global setWebStoreId(String webStoreId)`

Sets the Webstore Id for the request.

#### Parameters

| Param        | Description        |
| ------------ | ------------------ |
| `webStoreId` | Id of the WebStore |

### `global setEffectiveAccountId(String effectiveAccountId)`

Sets the effective account Id for the request.

#### Parameters

| Param                | Description      |
| -------------------- | ---------------- |
| `effectiveAccountId` | Buyer Account Id |

### `global setCurrencyIsoCode(String currencyIsoCode)`

Sets the currency ISO code for the pricing request.

#### Parameters

| Param             | Description                                                                 |
| ----------------- | --------------------------------------------------------------------------- |
| `currencyIsoCode` | ISO code of currency in which you want to retrieve the price of the product |

### `global getTxnPricingRequestItems()`

Retrieves the list of items in [commercestorepricing.TxnPricingRequestItemCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TxnPricingRequestItemCollection.md) by delegating the call to internal java class

#### Returns

| Type                            | Description                                   |
| ------------------------------- | --------------------------------------------- |
| TxnPricingRequestItemCollection | list of txnPricingRequestItems in the request |

### `global removeTxnPricingRequestItem(TransactionalPricingRequestItem txnPricingRequestItem)`

Removes a txnPricingRequestItem from [commercestorepricing.TxnPricingRequestItemCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TxnPricingRequestItemCollection.md) by delegating the call to internal java class

#### Parameters

| Param                   | Description                                                |
| ----------------------- | ---------------------------------------------------------- |
| `txnPricingRequestItem` | <TransactionalPricingRequestItem>> to remove from the list |

### `global addTxnPricingRequestItem(TransactionalPricingRequestItem txnPricingRequestItem)`

Add a Request item to [commercestorepricing.TxnPricingRequestItemCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TxnPricingRequestItemCollection.md) by delegating the call to internal java class

#### Parameters

| Param                   | Description                                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| `txnPricingRequestItem` | [commercestorepricing.TransactionalPricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequestItem.md) to add to the list |

---
