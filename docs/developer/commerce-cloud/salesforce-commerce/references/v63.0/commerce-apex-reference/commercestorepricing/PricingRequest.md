---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd227d90a1249e2bb379c8966c1d9fd8dc34bec4a079455d7de7cf210d64e580
title: commercestorepricing.PricingRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/commercestorepricing/PricingRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60aa1dea96796b765daebe99ee0a34f107af803d466c477e238ffac65d6fdf5d
products:
  - B2B Commerce
---
# commercestorepricing.PricingRequest

Provides product prices for buyer accounts in a WebStore.

## Constructors

### `global PricingRequest()`

Constructs a new PricingRequest object.

---

## Methods

### `global getWebStoreId()`

Returns the Webstore Id for the pricing request.

#### Returns

| Type   | Description             |
| ------ | ----------------------- |
| String | The Id of the Webstore. |

### `global getEffectiveAccountId()`

Returns the effective account Id set in the pricing request.

#### Returns

| Type   | Description                            |
| ------ | -------------------------------------- |
| String | The effective account Id of the buyer. |

### `global getCurrencyIsoCode()`

Returns the currency ISO code set in the pricing request.

#### Returns

| Type   | Description            |
| ------ | ---------------------- |
| String | The currency ISO code. |

### `global setWebStoreId(String webStoreId)`

Sets the Webstore Id for the pricing request.

#### Parameters

| Param        | Description        |
| ------------ | ------------------ |
| `webStoreId` | Id of the WebStore |

### `global setEffectiveAccountId(String effectiveAccountId)`

Sets the effective account Id for the pricing request.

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

### `global getPricingRequestItems()`

Retrieves the list of pricing request items by delegating the call to internal java class

#### Returns

| Type                         | Description                   |
| ---------------------------- | ----------------------------- |
| PricingRequestItemCollection | list of pricing request items |

### `global removePricingRequestItem(PricingRequestItem pricingRequestItem)`

Removes an item from the list of request items by delegating the call to internal java class

#### Parameters

| Param                | Description                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------ |
| `pricingRequestItem` | [commercestorepricing.PricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItem.md) to remove from the list |

### `global addPricingRequestItem(PricingRequestItem pricingRequestItem)`

Add a PricingRequestItem to list of request items by delegating the call to internal java class

#### Parameters

| Param                | Description                                                                           |
| -------------------- | ------------------------------------------------------------------------------------- |
| `pricingRequestItem` | [commercestorepricing.PricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItem.md) to add to the list |

---
