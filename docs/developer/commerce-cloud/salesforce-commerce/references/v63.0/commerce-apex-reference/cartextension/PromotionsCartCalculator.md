---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbbb6170132f374cdd6d520c239e66f3a4ef955203cc1b6a21fd9d2e908551cb
title: abstract CartExtension.PromotionsCartCalculator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/cartextension/PromotionsCartCalculator.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PromotionsCartCalculator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57bd9041c36dcf49c141edeb1f5bad8674dca66d0c98c8950881c90e6a159c49
products:
  - B2B Commerce
---
# abstract CartExtension.PromotionsCartCalculator

## Constructors

### `global PromotionsCartCalculator()`

### `global PromotionsCartCalculator(CartExtension mockExecutor)`

---

## Methods

### `global virtual override void calculate(CartCalculateCalculatorRequest request)`

Recalculates Promotions for the cart.

#### Parameters

| Param                            | Description                                       |
| -------------------------------- | ------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The `CartCalculateCalculatorRequest` to act upon. |

---
