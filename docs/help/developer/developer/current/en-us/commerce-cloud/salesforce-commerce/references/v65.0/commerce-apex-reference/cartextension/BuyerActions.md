---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d50bcb7589697b407802b539d36721adc1db3127e4f9161184587d44632adee4
title: virtual CartExtension.BuyerActions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/BuyerActions.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0730472f013856f10815ebf4f8db1333fcf9175ef9f7cc2e159994d7c830ca7e
products:
  - B2B Commerce
---
# virtual CartExtension.BuyerActions

This Apex object exposes information about the buyer interactions that have happened with the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) since the last calculation run. It allows custom orchestration implementation, based on [CartCalculate](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculate.md), to use `getBuyerActions()` from the [CartExtension.CartCalculateOrchestratorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateOrchestratorRequest.md) object to choose which calculators to run.
<br />To write Apex tests, use [CartExtension.BuyerActionsMock](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActionsMock.md).

## Methods

### `global virtual Boolean isCheckoutStarted()`

Returns `true` if the buyer has started checkout, `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isDeliveryMethodSelected()`

Returns `true` if the buyer has selected a delivery method, `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isDeliveryGroupChanged()`

Returns `true` if the buyer has created, updated, or deleted a delivery group, `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isCartItemChanged()`

Returns `true` if the buyer has created, updated, or deleted a cart item, `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isCouponChanged()`

Returns `true` if the buyer has created, updated, or deleted a coupon, `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isRecalculationRequested()`

Returns `true` if the buyer has requested all calculations to be performed on the cart,`false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isEvaluateShippingRequested()`

Returns `true` if the buyer has requested shipping evaluations to be performed on the cart,`false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isEvaluateTaxesRequested()`

Returns `true` if the buyer has requested tax evaluations to be performed on the cart,`false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

---
