---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2472f91d59b9201df9ce791d983207d452e5978860e254ebd73c1d61b5cd631f
title: CartExtension.BuyerActionDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/cartextension/BuyerActionDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eff257ad04418c81ad6d1d775c9d66ce0b7734f98279acd88a124ca2df007fc
products:
  - B2B Commerce
---
# CartExtension.BuyerActionDetails

This Apex object exposes details about the buyer interactions that have happened within the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) since the last [CartExtension.CartCalculate](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculate.md) run. It provides information that can be used to optimize the business logic in custom calculators.

## Methods

### `global Boolean isCheckoutStarted()`

Indicates whether Checkout has started

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | s Boolean   |

### `global List<CartDeliveryGroupChange> getDeliveryGroupChanges()`

Get the list of changed Delivery Groups with detailed info about the changes

#### Returns

| Type                            | Description                     |
| ------------------------------- | ------------------------------- |
| `List<CartDeliveryGroupChange>` | s List<CartDeliveryGroupChange> |

### `global List<CartItemChange> getCartItemChanges()`

Get the list of changed Cart Items with detailed info about the changes

#### Returns

| Type                   | Description            |
| ---------------------- | ---------------------- |
| `List<CartItemChange>` | s List<CartItemChange> |

### `global List<CouponChange> getCouponChanges()`

Get the list of changed Coupons with detailed info about the changes

#### Returns

| Type                 | Description          |
| -------------------- | -------------------- |
| `List<CouponChange>` | s List<CouponChange> |

---

## Classes

### Builder

Builds an instance of BuyerActionDetails. This should only be used for Apex unit testing.

### Constructors

#### `global Builder()`

---

### Methods

#### `global Builder withCheckoutStarted(boolean isCheckoutStarted)`

#### `global Builder withDeliveryGroupChanges(List&lt;CartDeliveryGroupChange&gt; deliveryGroupChanges)`

#### `global Builder withCartItemChanges(List&lt;CartItemChange&gt; cartItemChanges)`

#### `global Builder withCouponChanges(List&lt;CouponChange&gt; couponChanges)`

#### `global BuyerActionDetails build()`

---

---
