---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fdea04246459d452b46191addad09372350a7ce4bc1c6bc2915646c95b1c014
title: CartExtension.CouponChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CouponChange.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CouponChange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9e215e2636d0eb9ed1448957e2e9208815ae18cce6e78b8ca62724259952c26
products:
  - B2B Commerce
---
# CartExtension.CouponChange

Object that may contain data about a changed coupon (CartAdjustmentBasis), that can be used to optimize the business logic in custom calculators.

## Constructors

### `global CouponChange(OptionalCartAdjustmentBasis optionalCartAdjustmentBasis)`

Constructor for `CouponChange` object to be used only in Apex unit test. All arguments are required.

#### Parameters

| Param                         | Description                           |
| ----------------------------- | ------------------------------------- |
| `OptionalCartAdjustmentBasis` | Provides the changed adjustment basis |

---

## Methods

### `global OptionalCartAdjustmentBasis getChangedAdjustmentBasis()`

Get the changed CartAdjustmentBasis

#### Returns

| Type                          | Description                 |
| ----------------------------- | --------------------------- |
| `OptionalCartAdjustmentBasis` | OptionalCartAdjustmentBasis |

### `global Boolean isAdded()`

Checks whether a coupon has been added

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | Boolean     |

### `global Boolean isRemoved()`

Checks whether a coupon has been removed

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | Boolean     |

---

## Classes

### Builder

Builds an instance of CouponChange. This should only be used for Apex unit testing.

### Constructors

#### `global Builder()`

---

### Methods

#### `global Builder withChangedAdjustmentBasis(OptionalCartAdjustmentBasis optionalCartAdjustmentBasis)`

#### `global Builder withAdded(boolean isAdded)`

#### `global Builder withRemoved(boolean isRemoved)`

#### `global CouponChange build()`

---

---
