---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 636813d52c984b9f45e1a8bfab0b9a0fd4bff6f32cc844c67ccb326558eab79a
title: virtual CartExtension.CartCalculate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/cartextension/CartCalculate.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faa819eb5eefc9ddf64d9567f3522d0377559c4150deb17ac1c363dea505014f
products:
  - B2B Commerce
---
# virtual CartExtension.CartCalculate

Entry point for the Cart calculations. The Salesforce app will call the `calculate` method when
starting Cart calculations. To implement custom calculator orchestration and handling logic, extend this
class and override the `calculate` method.

## Constructors

### `global CartCalculate()`

Default constructor

### `global CartCalculate(CartExtension mockExecutor)`

Constructs Cart Calculate Orchestrator with a mock executor for Apex testing.

#### Parameters

| Param          | Description                                          |
| -------------- | ---------------------------------------------------- |
| `mockExecutor` | Mock executor which can run the various calculators. |

---

## Methods

### `global virtual void calculate(CartCalculateOrchestratorRequest request)`

Calls specific calculators that modify the given cart. Can be overridden with custom logic. To access the overridden method, call `super.calculate()`. Returns nothing.

#### Parameters

| Param                              | Description                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `CartCalculateOrchestratorRequest` | The [CartExtension.CartCalculateOrchestratorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateOrchestratorRequest.md) to act on. |

### `global void prices(CartCalculateCalculatorRequest cartCalculateCalculatorRequest)`

Calls the custom Apex price calculator, if supplied. Otherwise, this method calls the default price calculator. This method cannot be overridden. Use with the `calculate` method. To supply a custom price calculator, see [CartExtension.PricingCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingCartCalculator.md).

#### Parameters

| Param                            | Description                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The [CartExtension.CartCalculateCalculatorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateCalculatorRequest.md) to act on. |

### `global void promotions(CartCalculateCalculatorRequest cartCalculateCalculatorRequest)`

Calls the custom Apex promotion calculator, if supplied. Otherwise, this method calls the default promotion calculator. This method cannot be overridden. Use with the `calculate` method. To supply a custom promotion calculator, see [CartExtension.PromotionsCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PromotionsCartCalculator.md).

#### Parameters

| Param                            | Description                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The [CartExtension.CartCalculateCalculatorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateCalculatorRequest.md) to act on. |

### `global void inventory(CartCalculateCalculatorRequest cartCalculateCalculatorRequest)`

Calls the custom Apex inventory calculator, if supplied. Otherwise, this method calls the default inventory calculator. This method cannot be overridden. Use with the `calculate` method. To supply a custom inventory calculator, see [CartExtension.InventoryCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryCartCalculator.md).

#### Parameters

| Param                            | Description                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The [CartExtension.CartCalculateCalculatorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateCalculatorRequest.md) to act on. |

### `global void shipping(CartCalculateCalculatorRequest cartCalculateCalculatorRequest)`

Calls the custom Apex shipping calculator, if supplied. Otherwise, this method calls the default shipping calculator. This method cannot be overridden. Use with the `calculate` method. To supply a custom shipping calculator, see [CartExtension.ShippingCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ShippingCartCalculator.md).

#### Parameters

| Param                            | Description                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The [CartExtension.CartCalculateCalculatorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateCalculatorRequest.md) to act on. |

### `global void shippingPromotions(CartCalculateCalculatorRequest cartCalculateCalculatorRequest)`

Applies shipping promotions to the cart using the built-in calculator. In your custom orchestrator's `calculate()` method, call `shippingPromotions()` after `shipping()` and before `postShipping()` and `taxes()` to follow the default order. This method cannot be overridden.

#### Parameters

| Param                            | Description                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The [CartExtension.CartCalculateCalculatorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateCalculatorRequest.md) to act on. |

### `global void taxes(CartCalculateCalculatorRequest cartCalculateCalculatorRequest)`

Calls the custom Apex tax calculator, if supplied. Otherwise, this method calls the default tax calculator. This method cannot be overridden. Use with the `calculate` method. To supply a custom tax calculator, see [CartExtension.TaxCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxCartCalculator.md).

#### Parameters

| Param                            | Description                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The [CartExtension.CartCalculateCalculatorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateCalculatorRequest.md) to act on. |

### `global void postShipping(CartCalculateCalculatorRequest cartCalculateCalculatorRequest)`

Selects the Cheapest Delivery Method and adds Shipping Charge Item to the Cart This method cannot be overridden. Returns nothing.

#### Parameters

| Param                              | Description                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `CartCalculateOrchestratorRequest` | The [CartExtension.CartCalculateOrchestratorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateOrchestratorRequest.md) to act on. |

---
