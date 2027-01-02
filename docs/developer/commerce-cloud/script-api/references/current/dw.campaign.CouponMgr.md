---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 539d0b1f8bdce6eaae37ce55eb870f0890cd306d7e9e8b675c2c35060ada421e
title: Class CouponMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.CouponMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e04bd56529ea346e7c5eeadc80a06b97b6bb2b3905ad6fd57488246fe9c827d
products:
  - B2C Commerce
---

# Class CouponMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.CouponMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponMgr.md)

Manager to access coupons.


## Constant Summary

| Constant | Description |
| --- | --- |
| [MR_ERROR_INVALID_SITE_ID](#mr_error_invalid_site_id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "MASKREDEMPTIONS_SITE_NOT_FOUND" | Indicates that an error occurred because a valid data domain cannot be found for given siteID. |

## Property Summary

| Property | Description |
| --- | --- |
| [coupons](#coupons): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all coupons in the current site in no specific order. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [getCoupon](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponMgr.md#getcouponstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the coupon with the specified ID. |
| static [getCouponByCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponMgr.md#getcouponbycodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Tries to find a coupon for the given coupon code. |
| static [getCoupons](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponMgr.md#getcoupons)() | Returns all coupons in the current site in no specific order. |
| static [getRedemptions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponMgr.md#getredemptionsstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns list of CouponRedemptions for the specified coupon and coupon code,  sorted by redemption date descending (i.e. |
| static [maskRedemptions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponMgr.md#maskredemptionsstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Mask customer email address in coupon redemptions for the given siteID and email address |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### MR_ERROR_INVALID_SITE_ID

- MR_ERROR_INVALID_SITE_ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "MASKREDEMPTIONS_SITE_NOT_FOUND"
  - : Indicates that an error occurred because a valid data domain cannot be found for given siteID.


---

## Property Details

### coupons
- coupons: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all coupons in the current site in no specific order.


---

## Method Details

### getCoupon(String)
- static getCoupon(couponID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Coupon](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md)
  - : Returns the coupon with the specified ID.

    **Parameters:**
    - couponID - the coupon identifier.

    **Returns:**
    - Coupon with specified ID or null


---

### getCouponByCode(String)
- static getCouponByCode(couponCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Coupon](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md)
  - : Tries to find a coupon for the given coupon code. The method first
      searches for a coupon with a fixed code matching the passed value. If no
      such fixed coupon is found, it searches for a coupon with a
      system-generated code matching the passed value. If found, the coupon is
      returned. Otherwise, the method returns null.


    **Parameters:**
    - couponCode - The coupon code to get the coupon for.

    **Returns:**
    - The coupon with the matching coupon code or null if no coupon was
              found.



---

### getCoupons()
- static getCoupons(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all coupons in the current site in no specific order.

    **Returns:**
    - Coupons in current site


---

### getRedemptions(String, String)
- static getRedemptions(couponID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), couponCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns list of CouponRedemptions for the specified coupon and coupon code,
      sorted by redemption date descending (i.e. last redemption first).
      Usually, there should only either be 0 or 1 redemption. But if a coupon and code
      is removed and recreated and re-issued later, there might be multiple such redemption records.
      Returns an empty list if no redemption record exists in system for the specified coupon and code.


    **Parameters:**
    - couponID - The coupon id to find redemption for.
    - couponCode - The coupon code to find redemption for.

    **Returns:**
    - A sorted list of CouponRedemptions for the specified coupon and coupon code or
      an empty list if no redemption record exists.



---

### maskRedemptions(String, String)
- static maskRedemptions(siteID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), email: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Mask customer email address in coupon redemptions for the given siteID and email address

    **Parameters:**
    - siteID - the site ID
    - email - the customer email address

    **Returns:**
    - The status of the masking result


---


