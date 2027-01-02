---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68f076a1f9679c5bfbcdda8e60a977156fd8fbab89b8b55c5debcb449c26559a
title: Class Coupon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.Coupon.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08e0927384e50cd81ad3446d910b98f3228dab0826e4a111757fe6c266e4e49d
products:
  - B2C Commerce
---

# Class Coupon

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.campaign.Coupon](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md)

Represents a coupon in Commerce Cloud Digital.


## Constant Summary

| Constant | Description |
| --- | --- |
| [TYPE_MULTIPLE_CODES](#type_multiple_codes): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "MULTIPLE_CODES" | Constant representing coupon type _multiple-codes_. |
| [TYPE_SINGLE_CODE](#type_single_code): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SINGLE_CODE" | Constant representing coupon type _single-code_. |
| [TYPE_SYSTEM_CODES](#type_system_codes): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SYSTEM_CODES" | Constant representing coupon type _system-codes_. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the coupon. |
| [codePrefix](#codeprefix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the prefix defined for coupons of type [TYPE_SYSTEM_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_system_codes)  If no prefix is defined, or coupon is of type [TYPE_SINGLE_CODE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_single_code)  or [TYPE_MULTIPLE_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_multiple_codes), null is returned. |
| [enabled](#enabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if coupon is enabled, else false. |
| [nextCouponCode](#nextcouponcode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the next unissued code of this coupon. |
| [promotions](#promotions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the coupon-based promotions directly or indirectly (through  campaigns) assigned to this coupon. |
| [redemptionLimitPerCode](#redemptionlimitpercode): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the defined limit on redemption per coupon code. |
| [redemptionLimitPerCustomer](#redemptionlimitpercustomer): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the defined limit on redemption of this coupon per customer. |
| [redemptionLimitPerTimeFrame](#redemptionlimitpertimeframe): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the defined limit on redemption per customer per time-frame (see  [getRedemptionLimitTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimittimeframe). |
| [redemptionLimitTimeFrame](#redemptionlimittimeframe): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the time-frame (in days) of the defined limit on redemption per  customer per time-frame. |
| [type](#type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the coupon type. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getCodePrefix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getcodeprefix)() | Returns the prefix defined for coupons of type [TYPE_SYSTEM_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_system_codes)  If no prefix is defined, or coupon is of type [TYPE_SINGLE_CODE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_single_code)  or [TYPE_MULTIPLE_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_multiple_codes), null is returned. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getid)() | Returns the ID of the coupon. |
| [getNextCouponCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getnextcouponcode)() | Returns the next unissued code of this coupon. |
| [getPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getpromotions)() | Returns the coupon-based promotions directly or indirectly (through  campaigns) assigned to this coupon. |
| [getRedemptionLimitPerCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimitpercode)() | Returns the defined limit on redemption per coupon code. |
| [getRedemptionLimitPerCustomer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimitpercustomer)() | Returns the defined limit on redemption of this coupon per customer. |
| [getRedemptionLimitPerTimeFrame](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimitpertimeframe)() | Returns the defined limit on redemption per customer per time-frame (see  [getRedemptionLimitTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimittimeframe). |
| [getRedemptionLimitTimeFrame](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimittimeframe)() | Returns the time-frame (in days) of the defined limit on redemption per  customer per time-frame. |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#gettype)() | Returns the coupon type. |
| [isEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#isenabled)() | Returns true if coupon is enabled, else false. |

### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### TYPE_MULTIPLE_CODES

- TYPE_MULTIPLE_CODES: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "MULTIPLE_CODES"
  - : Constant representing coupon type _multiple-codes_.


---

### TYPE_SINGLE_CODE

- TYPE_SINGLE_CODE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SINGLE_CODE"
  - : Constant representing coupon type _single-code_.


---

### TYPE_SYSTEM_CODES

- TYPE_SYSTEM_CODES: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SYSTEM_CODES"
  - : Constant representing coupon type _system-codes_.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the coupon.


---

### codePrefix
- codePrefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the prefix defined for coupons of type [TYPE_SYSTEM_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_system_codes)
      If no prefix is defined, or coupon is of type [TYPE_SINGLE_CODE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_single_code)
      or [TYPE_MULTIPLE_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_multiple_codes), null is returned.



---

### enabled
- enabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if coupon is enabled, else false.


---

### nextCouponCode
- nextCouponCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the next unissued code of this coupon.
      For single-code coupons, the single fixed coupon code is returned.
      For all multi-code coupons, the next available, unissued coupon code is returned.
      If all codes of the coupon have been issued, then there is no next code, and null is returned.
      
      A transaction is required when calling this method. This needs to be ensured by the calling script.



---

### promotions
- promotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the coupon-based promotions directly or indirectly (through
      campaigns) assigned to this coupon.



---

### redemptionLimitPerCode
- redemptionLimitPerCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the defined limit on redemption per coupon code. Null is
      returned if no limit is defined, which means that each code can be
      redeemed an unlimited number of times.



---

### redemptionLimitPerCustomer
- redemptionLimitPerCustomer: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the defined limit on redemption of this coupon per customer.
      Null is returned if no limit is defined, which means that customers can
      redeem this coupon an unlimited number of times.



---

### redemptionLimitPerTimeFrame
- redemptionLimitPerTimeFrame: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the defined limit on redemption per customer per time-frame (see
      [getRedemptionLimitTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimittimeframe). Null is returned if no limit is
      defined, which means that there is no time-specific redemption limit for
      customers.


    **See Also:**
    - [getRedemptionLimitTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimittimeframe)


---

### redemptionLimitTimeFrame
- redemptionLimitTimeFrame: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the time-frame (in days) of the defined limit on redemption per
      customer per time-frame. Null is returned if no limit is defined, which
      means that there is no time-specific redemption limit for customers.


    **See Also:**
    - [getRedemptionLimitPerTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimitpertimeframe)


---

### type
- type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the coupon type.
      Possible values are [TYPE_SINGLE_CODE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_single_code), [TYPE_MULTIPLE_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_multiple_codes)
      and [TYPE_SYSTEM_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_system_codes).



---

## Method Details

### getCodePrefix()
- getCodePrefix(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the prefix defined for coupons of type [TYPE_SYSTEM_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_system_codes)
      If no prefix is defined, or coupon is of type [TYPE_SINGLE_CODE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_single_code)
      or [TYPE_MULTIPLE_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_multiple_codes), null is returned.


    **Returns:**
    - Coupon code prefix or null


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the coupon.

    **Returns:**
    - Coupon ID


---

### getNextCouponCode()
- getNextCouponCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the next unissued code of this coupon.
      For single-code coupons, the single fixed coupon code is returned.
      For all multi-code coupons, the next available, unissued coupon code is returned.
      If all codes of the coupon have been issued, then there is no next code, and null is returned.
      
      A transaction is required when calling this method. This needs to be ensured by the calling script.


    **Returns:**
    - Next available code of this coupon, or null if there are no available codes.


---

### getPromotions()
- getPromotions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the coupon-based promotions directly or indirectly (through
      campaigns) assigned to this coupon.


    **Returns:**
    - Promotions assigned to the coupon in no particular order.


---

### getRedemptionLimitPerCode()
- getRedemptionLimitPerCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the defined limit on redemption per coupon code. Null is
      returned if no limit is defined, which means that each code can be
      redeemed an unlimited number of times.


    **Returns:**
    - The maximum number of redemption per coupon code


---

### getRedemptionLimitPerCustomer()
- getRedemptionLimitPerCustomer(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the defined limit on redemption of this coupon per customer.
      Null is returned if no limit is defined, which means that customers can
      redeem this coupon an unlimited number of times.


    **Returns:**
    - The maximum number of redemption per customer


---

### getRedemptionLimitPerTimeFrame()
- getRedemptionLimitPerTimeFrame(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the defined limit on redemption per customer per time-frame (see
      [getRedemptionLimitTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimittimeframe). Null is returned if no limit is
      defined, which means that there is no time-specific redemption limit for
      customers.


    **Returns:**
    - The maximum number of redemption per customer within time-frame

    **See Also:**
    - [getRedemptionLimitTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimittimeframe)


---

### getRedemptionLimitTimeFrame()
- getRedemptionLimitTimeFrame(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the time-frame (in days) of the defined limit on redemption per
      customer per time-frame. Null is returned if no limit is defined, which
      means that there is no time-specific redemption limit for customers.


    **Returns:**
    - Timeframe (days) of redemption per time

    **See Also:**
    - [getRedemptionLimitPerTimeFrame()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#getredemptionlimitpertimeframe)


---

### getType()
- getType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the coupon type.
      Possible values are [TYPE_SINGLE_CODE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_single_code), [TYPE_MULTIPLE_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_multiple_codes)
      and [TYPE_SYSTEM_CODES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Coupon.md#type_system_codes).


    **Returns:**
    - Coupon type


---

### isEnabled()
- isEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if coupon is enabled, else false.

    **Returns:**
    - true if coupon is enabled.


---


