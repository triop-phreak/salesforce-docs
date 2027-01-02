---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39c28a57eb225d58a5a1825691f2d0be75dc34d4cd6e332b472a2ff9ceef3ebf
title: abstract CartExtension.ShippingCartCalculator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/ShippingCartCalculator.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ShippingCartCalculator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc88f0cf9cea0fb91e153f209cad5df15c94ce5d4b468354df45ccd5d69803a4
products:
  - B2B Commerce
---
# abstract CartExtension.ShippingCartCalculator

## Constructors

### `global ShippingCartCalculator()`

### `global ShippingCartCalculator(CartExtension mockExecutor)`

---

## Methods

### `global virtual override void calculate(CartCalculateCalculatorRequest request)`

Calculate the shipping methods by populating `CartDeliveryGroupMethods`.

#### Parameters

| Param                            | Description                                       |
| -------------------------------- | ------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The `CartCalculateCalculatorRequest` to act upon. |

#### Example

```apex
ShippingCalculatorSampleClass.calculate(CartCalculateCalculatorRequest);
```

---
