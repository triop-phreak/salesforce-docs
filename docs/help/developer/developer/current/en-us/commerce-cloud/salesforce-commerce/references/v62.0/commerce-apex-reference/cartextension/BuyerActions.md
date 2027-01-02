---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1aa883132b97a5ebbb444d4738bb78b7ba1558bdc20e5027a35457d2a2060c23
title: virtual CartExtension.BuyerActions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/BuyerActions.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93032dd4422cd079b08233b49b54501b1dd410699065227c9aef48c34fe3d325
products:
  - B2B Commerce
---
# virtual CartExtension.BuyerActions

This Apex object exposes information about the buyer interactions that have happened with the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) since the last calculation run. It allows custom orchestration implementation, based on [CartCalculate](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculate.md), to use `getBuyerActions()` from the [CartExtension.CartCalculateOrchestratorRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateOrchestratorRequest.md) object to choose which calculators to run.
<br />To write Apex tests, use [CartExtension.BuyerActionsMock](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActionsMock.md).

## Methods

### `global virtual Boolean isCartItemChanged()`

Returns `true` if the buyer has created, updated, or deleted a cart item, `false` otherwise.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global virtual Boolean isCheckoutStarted()`

Returns `true` if the buyer has started checkout, `false` otherwise.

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

### `global virtual Boolean isRecalculationRequested()`

Returns `true` if the buyer has requested a complete calculation for the cart, `false` otherwise. Possible calculations include computing prices, evaluating promotions, checking the inventory, computing shipping costs, evaluating shipping promotions, applying post shipping adjustments, and computing taxes.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

---
