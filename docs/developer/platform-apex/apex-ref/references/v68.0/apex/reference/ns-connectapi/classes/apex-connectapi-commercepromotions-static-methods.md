---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd238ffc1b705a7aff1d4ff05c95647750767c2083adca1758680207e39e9579
title: CommercePromotions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercepromotions-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddbb0d66c3ebe566205725fd9b72cdb0d9db807e4bfe5d1373b096ec4ab822d9
products:
  - Salesforce Platform
---

# CommercePromotions Class

Evaluate promotions for Commerce orders. Get coupon code redemption usage.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommercePromotions Methods

These methods are for `CommercePromotions`. All methods are static.

**note:** Don’t write an Apex test that calls these `CommercePromotions` APIs within the context of a guest.

-   **[decreaseRedemption(couponCodeRedemption)](#decreaseredemptioncouponcoderedemption)**  


    Get coupon code redemption usage to revert a previously redeemed coupon code.

-   **[evaluate(salesTransaction)](#evaluatesalestransaction)**  


    Determine which promotions the customer is eligible for based on the store and buyer group, and compute the applicable price adjustments based on the coupons and the items in the cart. This API evaluates only the first 50 active manual promotions and first 50 active automatic promotions, based on priority. This API computes and returns applicable price adjustments, but it does not apply those adjustments to the webcart record. If you want to enable promotions based on shipping, contact Salesforce Customer Support.

-   **[increaseRedemption(couponCodeRedemption)](#increaseredemptioncouponcoderedemption)**  


    Get coupon code redemption addition (increase) usage.


### `decreaseRedemption(couponCodeRedemption)`

Get coupon code redemption usage to revert a previously redeemed coupon code.

#### API Version

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CouponCodeRedemptionCollection decreaseRedemption(ConnectApi.CouponCodeRedemptionInput couponCodeRedemption)`



#### Parameters

- _couponCodeRedemption_

    - : Type: [`ConnectApi.CouponCodeRedemptionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-coupon-code-redemption.md)

      Tracks each coupon code redemption.

#### Return Value

Type: [`ConnectApi.CouponCodeRedemptionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-coupon-code-redemption-collection.md)

### `evaluate(salesTransaction)`

Determine which promotions the customer is eligible for based on the store and buyer group, and compute the applicable price adjustments based on the coupons and the items in the cart. This API evaluates only the first 50 active manual promotions and first 50 active automatic promotions, based on priority. This API computes and returns applicable price adjustments, but it does not apply those adjustments to the webcart record. If you want to enable promotions based on shipping, contact Salesforce Customer Support.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.PromotionEvaluation evaluate(ConnectApi.PromotionEvaluateInput salesTransaction)`



#### Parameters

- _salesTransaction_

    - : Type: [`ConnectApi.PromotionEvaluateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-promotion-evaluate.md)

      Find promotions that the customer is eligible for and compute their discounts.

#### Return Value

Type: [`ConnectApi.PromotionEvaluation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-promotion-evaluation.md)

### `increaseRedemption(couponCodeRedemption)`

Get coupon code redemption addition (increase) usage.

#### API Version

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CouponCodeRedemptionCollection increaseRedemption(ConnectApi.CouponCodeRedemptionInput couponCodeRedemption)`



#### Parameters

- _couponCodeRedemption_

    - : Type: [`ConnectApi.CouponCodeRedemptionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-coupon-code-redemption.md)

      Tracks each coupon code redemption.

#### Return Value

Type: [`ConnectApi.CouponCodeRedemptionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-coupon-code-redemption-collection.md)

