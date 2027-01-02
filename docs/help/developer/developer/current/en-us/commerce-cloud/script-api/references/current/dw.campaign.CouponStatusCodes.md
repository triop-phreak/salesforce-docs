---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f314bbb3deed85e466e7503e9e8f21a6a48d7051f67a3ac6ae05615988666e6c
title: Class CouponStatusCodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.CouponStatusCodes.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponStatusCodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3a3bd68d9bb44f0050742ccc213ca37d73df3289fd5777fd6dd21a2068ec890
products:
  - B2C Commerce
---

# Class CouponStatusCodes

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.CouponStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponStatusCodes.md)

Helper class containing status codes for why a coupon code cannot be added
to cart or why a coupon code already in cart is not longer valid for redemption.



## Constant Summary

| Constant | Description |
| --- | --- |
| [APPLIED](#applied): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPLIED" | Coupon is currently applied in basket = Coupon code is valid for redemption and  Coupon is assigned to one or multiple applicable promotions. |
| [COUPON_ALREADY_IN_BASKET](#coupon_already_in_basket): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_ALREADY_IN_BASKET" | Indicates that another code of the same MultiCode/System coupon has already been added to basket. |
| [COUPON_CODE_ALREADY_IN_BASKET](#coupon_code_already_in_basket): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_CODE_ALREADY_IN_BASKET" | Indicates that coupon code has already been added to basket. |
| [COUPON_CODE_ALREADY_REDEEMED](#coupon_code_already_redeemed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_CODE_ALREADY_REDEEMED" | Indicates that code of MultiCode/System coupon has already been redeemed. |
| [COUPON_CODE_UNKNOWN](#coupon_code_unknown): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_CODE_UNKNOWN" | Indicates that coupon not found for given coupon code or that the code itself was not found. |
| [COUPON_DISABLED](#coupon_disabled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_DISABLED" | Indicates that coupon is not enabled. |
| [CUSTOMER_REDEMPTION_LIMIT_EXCEEDED](#customer_redemption_limit_exceeded): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMER_REDEMPTION_LIMIT_EXCEEDED" | Indicates that No. |
| [NO_ACTIVE_PROMOTION](#no_active_promotion): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO_ACTIVE_PROMOTION" | Indicates that coupon is not assigned to an active promotion. |
| [NO_APPLICABLE_PROMOTION](#no_applicable_promotion): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO_APPLICABLE_PROMOTION" | Coupon is assigned to one or multiple active promotions, but none of these promotions is currently applicable. |
| [REDEMPTION_LIMIT_EXCEEDED](#redemption_limit_exceeded): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REDEMPTION_LIMIT_EXCEEDED" | Indicates that no. |
| [TIMEFRAME_REDEMPTION_LIMIT_EXCEEDED](#timeframe_redemption_limit_exceeded): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TIMEFRAME_REDEMPTION_LIMIT_EXCEEDED" | Indicates that No. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### APPLIED

- APPLIED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPLIED"
  - : Coupon is currently applied in basket = Coupon code is valid for redemption and
      Coupon is assigned to one or multiple applicable promotions.



---

### COUPON_ALREADY_IN_BASKET

- COUPON_ALREADY_IN_BASKET: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_ALREADY_IN_BASKET"
  - : Indicates that another code of the same MultiCode/System coupon has already been added to basket.


---

### COUPON_CODE_ALREADY_IN_BASKET

- COUPON_CODE_ALREADY_IN_BASKET: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_CODE_ALREADY_IN_BASKET"
  - : Indicates that coupon code has already been added to basket.


---

### COUPON_CODE_ALREADY_REDEEMED

- COUPON_CODE_ALREADY_REDEEMED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_CODE_ALREADY_REDEEMED"
  - : Indicates that code of MultiCode/System coupon has already been redeemed.


---

### COUPON_CODE_UNKNOWN

- COUPON_CODE_UNKNOWN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_CODE_UNKNOWN"
  - : Indicates that coupon not found for given coupon code or that the code itself was not found.


---

### COUPON_DISABLED

- COUPON_DISABLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_DISABLED"
  - : Indicates that coupon is not enabled.


---

### CUSTOMER_REDEMPTION_LIMIT_EXCEEDED

- CUSTOMER_REDEMPTION_LIMIT_EXCEEDED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMER_REDEMPTION_LIMIT_EXCEEDED"
  - : Indicates that No. of redemptions per code & customer exceeded.


---

### NO_ACTIVE_PROMOTION

- NO_ACTIVE_PROMOTION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO_ACTIVE_PROMOTION"
  - : Indicates that coupon is not assigned to an active promotion.


---

### NO_APPLICABLE_PROMOTION

- NO_APPLICABLE_PROMOTION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO_APPLICABLE_PROMOTION"
  - : Coupon is assigned to one or multiple active promotions, but none of these promotions is currently applicable.


---

### REDEMPTION_LIMIT_EXCEEDED

- REDEMPTION_LIMIT_EXCEEDED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REDEMPTION_LIMIT_EXCEEDED"
  - : Indicates that no. of redemptions per code exceeded.
      Usually happens for single code coupons



---

### TIMEFRAME_REDEMPTION_LIMIT_EXCEEDED

- TIMEFRAME_REDEMPTION_LIMIT_EXCEEDED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TIMEFRAME_REDEMPTION_LIMIT_EXCEEDED"
  - : Indicates that No. of redemptions per code,customer & time exceeded.


---


