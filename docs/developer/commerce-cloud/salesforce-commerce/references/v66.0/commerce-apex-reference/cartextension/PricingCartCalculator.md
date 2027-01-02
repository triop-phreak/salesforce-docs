---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba738603cb75fea6197731499aec6f92438b2dc16c84ecf21bc880651c403c4f
title: abstract CartExtension.PricingCartCalculator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/PricingCartCalculator.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingCartCalculator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e51bd56bb151936bece0916436f879329e1ac7e7890d0a2c34b4439832f9811b
products:
  - B2B Commerce
---
# abstract CartExtension.PricingCartCalculator

## Constructors

### `global PricingCartCalculator()`

### `global PricingCartCalculator(CartExtension mockExecutor)`

---

## Methods

### `global virtual override void calculate(CartCalculateCalculatorRequest request)`

Obtain pricing data for all the products in the request.

#### Parameters

| Param                            | Description                                       |
| -------------------------------- | ------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The `CartCalculateCalculatorRequest` to act upon. |

---
