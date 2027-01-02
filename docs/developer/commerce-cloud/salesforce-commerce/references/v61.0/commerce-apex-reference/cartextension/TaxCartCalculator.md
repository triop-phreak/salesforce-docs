---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ef8369057e14200621bb09229812fb16f7172852537966690d46e508ff7852b
title: abstract CartExtension.TaxCartCalculator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/TaxCartCalculator.md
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
