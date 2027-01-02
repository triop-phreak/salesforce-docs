---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42481ae959cad829c36543b0974513f3ec07e1d1af005e63337c02ca2086fa9b
title: abstract CartExtension.PromotionsCartCalculator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/cartextension/PromotionsCartCalculator.md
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
