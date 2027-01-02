---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 853a24143b976683133df8711f01f119a10c3a8d287cf931b284dfe2603609e9
title: virtual CartExtension.BuyerActions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/BuyerActions.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a2d1cea47124f20671d17ccf473dc9c91f89e0f543f1e07bb228b4c8c8f8c21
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

---
