---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 692fe3ebd1bdbb1475a51129d59c5f02733069e253528c46a9b59ca81f9a0ab7
title: abstract CartExtension.TaxCartCalculator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/cartextension/TaxCartCalculator.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxCartCalculator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f9f92dda02aa6104d273dca78a697ccf32f906cac5010ad546fd8bd621c8161
products:
  - B2B Commerce
---
# abstract CartExtension.TaxCartCalculator

## Constructors

### `global TaxCartCalculator()`

### `global TaxCartCalculator(CartExtension mockExecutor)`

---

## Methods

### `global virtual override void calculate(CartCalculateCalculatorRequest request)`

Calculate taxes for all the products in the request.

#### Parameters

| Param                            | Description                                       |
| -------------------------------- | ------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The `CartCalculateCalculatorRequest` to act upon. |

#### Example

```apex
TaxCalculatorSampleClass.calculate(CartCalculateCalculatorRequest);
```

---
