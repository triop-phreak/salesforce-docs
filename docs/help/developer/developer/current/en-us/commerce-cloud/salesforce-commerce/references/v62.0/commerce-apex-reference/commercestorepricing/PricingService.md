---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 998bab2ae6a9e71fdc4d7d85e35af2d4acb12aaf645b8ef3697d57b8efb9a62a
title: commercestorepricing.PricingService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commercestorepricing/PricingService.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 717103193aafa375c6a9dcad61e82183ed264fff0abffec7468e517c30f98ed0
products:
  - B2B Commerce
---
# commercestorepricing.PricingService

Provides product prices for buyer accounts in a WebStore.

## Methods

### `global processPrice(PricingRequest request)`

Given a [commercestorepricing.PricingRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequest.md), return the [commercestorepricing.PricingResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponse.md) that computes the price for the products in the pricing request.

#### Parameters

| Param            | Description                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| `PricingRequest` | The input request that contains the products to be priced along with other contextual information |

#### Returns

| Type            | Description                                                |
| --------------- | ---------------------------------------------------------- |
| PricingResponse | The price of each of the products passed in as the request |

#### Example

```apex
PricingService.processPrice(pricingRequest);
```

### `global processTransactionalPrice(TransactionalPricingRequest request)`

Given a [commercestorepricing.TransactionalPricingRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequest.md), return the [commercestorepricing.TransactionalPricingResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponse.md) that computes the price for the products and total in the pricing request. The calculation always uses the catalog pricing as a starting point, and adjustments are applied based on other factors.

#### Parameters

| Param                         | Description                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------- |
| `TransactionalPricingRequest` | The input request that contains the products to be priced along with other contextual information |

#### Returns

| Type                         | Description                                                          |
| ---------------------------- | -------------------------------------------------------------------- |
| TransactionalPricingResponse | The price of each of the products and total passed in as the request |

#### Example

```apex
PricingService.processTransactionalPrice(transactionalPricingRequest);
```

---
