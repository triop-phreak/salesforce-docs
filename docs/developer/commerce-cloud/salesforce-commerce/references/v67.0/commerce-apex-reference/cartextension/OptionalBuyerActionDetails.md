---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f97201aba6f26d26cb70c63348a6958e918cefedcc3317b5508b62446ecb6031
title: CartExtension.OptionalBuyerActionDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/OptionalBuyerActionDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OptionalBuyerActionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaac2375f72154cfe61364dbe942fe6aa9a70183313fa0af174b0fbd5b5b8fcb
products:
  - B2B Commerce
---
# CartExtension.OptionalBuyerActionDetails

Optional representation of [CartExtension.BuyerActionDetails](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActionDetails.md). This object provides information (if available), that can be used to optimize the business logic in custom calculators.

## Methods

### `global static OptionalBuyerActionDetails of(BuyerActionDetails buyerActionDetails)`

Set specified BuyerActionDetails

#### Returns

| Type                         | Description                |
| ---------------------------- | -------------------------- |
| `OptionalBuyerActionDetails` | OptionalBuyerActionDetails |

### `global static OptionalBuyerActionDetails empty()`

Set empty BuyerActionDetails

#### Returns

| Type                         | Description                |
| ---------------------------- | -------------------------- |
| `OptionalBuyerActionDetails` | OptionalBuyerActionDetails |

### `global BuyerActionDetails get()`

Get BuyerActionDetails

#### Returns

| Type                 | Description        |
| -------------------- | ------------------ |
| `BuyerActionDetails` | BuyerActionDetails |

#### Throws

| Exception                     | Description                                                             |
| ----------------------------- | ----------------------------------------------------------------------- |
| `OptionalNotCheckedException` | If the `isPresent()` method was not called prior to calling this method |

### `global Boolean isPresent()`

Checks if BuyerActionDetails exist (not null)

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | Boolean     |

---
