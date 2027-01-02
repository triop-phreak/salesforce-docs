---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8df2605be776f868b4de2319467467b5f8b73aa3ecb2311ba2ea6c2a742c2ab
title: Class CouponLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.CouponLineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 729d39a08ef8e32764457e3c2bb49dd03657905f28e304d6753eba9903484059
products:
  - B2C Commerce
---

# Class CouponLineItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.CouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md)

The CouponLineItem class is used to store redeemed coupons in the Basket.


## Property Summary

| Property | Description |
| --- | --- |
| [applied](#applied): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the coupon is currently applied in the basket. |
| [basedOnCampaign](#basedoncampaign): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if the line item represents a coupon of a campaign. |
| [bonusDiscountLineItems](#bonusdiscountlineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the bonus discount line items of the line item container triggered  by this coupon. |
| [couponCode](#couponcode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the coupon code. |
| [priceAdjustments](#priceadjustments): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the price adjustments of the line item container triggered  by this coupon. |
| ~~[promotion](#promotion): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)~~ `(read-only)` | Returns the promotion related to the coupon line item. |
| ~~[promotionID](#promotionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)` | Returns the id of the related promotion. |
| [statusCode](#statuscode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | This method provides a detailed error status in case the coupon code of  this coupon line item instance became invalid. |
| [valid](#valid): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Allows to check whether the coupon code of this coupon line item instance  is valid. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [associatePriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#associatepriceadjustmentpriceadjustment)([PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)) | Associates the specified price adjustment with the coupon line item. |
| [getBonusDiscountLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#getbonusdiscountlineitems)() | Returns the bonus discount line items of the line item container triggered  by this coupon. |
| [getCouponCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#getcouponcode)() | Returns the coupon code. |
| [getPriceAdjustments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#getpriceadjustments)() | Returns the price adjustments of the line item container triggered  by this coupon. |
| ~~[getPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#getpromotion)()~~ | Returns the promotion related to the coupon line item. |
| ~~[getPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#getpromotionid)()~~ | Returns the id of the related promotion. |
| [getStatusCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#getstatuscode)() | This method provides a detailed error status in case the coupon code of  this coupon line item instance became invalid. |
| [isApplied](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#isapplied)() | Identifies if the coupon is currently applied in the basket. |
| [isBasedOnCampaign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#isbasedoncampaign)() | Returns true if the line item represents a coupon of a campaign. |
| [isValid](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#isvalid)() | Allows to check whether the coupon code of this coupon line item instance  is valid. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### applied
- applied: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the coupon is currently applied in the basket. A coupon
      line is applied if there exists at least one price adjustment related
      to the coupon line item.



---

### basedOnCampaign
- basedOnCampaign: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if the line item represents a coupon of a campaign. If the coupon line item represents a custom
      coupon code, the method returns false.



---

### bonusDiscountLineItems
- bonusDiscountLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the bonus discount line items of the line item container triggered
      by this coupon.



---

### couponCode
- couponCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the coupon code.


---

### priceAdjustments
- priceAdjustments: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the price adjustments of the line item container triggered
      by this coupon.



---

### promotion
- ~~promotion: [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)~~ `(read-only)`
  - : Returns the promotion related to the coupon line item.

    **Deprecated:**
**warning:** A coupon code and its coupon can be associated with
            multiple promotions. Therefore, this method is not
            appropriate anymore. For backward-compatibility, the method
            returns one of the promotions associated with the coupon
            code.

---

### promotionID
- ~~promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)`
  - : Returns the id of the related promotion.

    **Deprecated:**
**warning:** A coupon code and it's coupon can be associated with
            multiple promotions. Therefore, this method is not
            appropriate anymore. For backward-compatibility, the method
            returns the ID of one of the promotions associated with
            the coupon code.

---

### statusCode
- statusCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : This method provides a detailed error status in case the coupon code of
      this coupon line item instance became invalid.



---

### valid
- valid: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Allows to check whether the coupon code of this coupon line item instance
      is valid. Coupon line item is valid, if status code is one of the following:
      
      - [CouponStatusCodes.APPLIED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponStatusCodes.md#applied)
      - [CouponStatusCodes.NO_APPLICABLE_PROMOTION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponStatusCodes.md#no_applicable_promotion)



---

## Method Details

### associatePriceAdjustment(PriceAdjustment)
- associatePriceAdjustment(priceAdjustment: [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)): void
  - : Associates the specified price adjustment with the coupon line item. This method is only applicable if used for
      price adjustments and coupon line items NOT based on B2C Commerce campaigns.


    **Parameters:**
    - priceAdjustment - Price adjustment to be associated with coupon line item.


---

### getBonusDiscountLineItems()
- getBonusDiscountLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the bonus discount line items of the line item container triggered
      by this coupon.


    **Returns:**
    - Price adjustments triggered by the coupon


---

### getCouponCode()
- getCouponCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the coupon code.

    **Returns:**
    - Coupon code


---

### getPriceAdjustments()
- getPriceAdjustments(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the price adjustments of the line item container triggered
      by this coupon.


    **Returns:**
    - Price adjustments triggered by the coupon


---

### getPromotion()
- ~~getPromotion(): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)~~
  - : Returns the promotion related to the coupon line item.

    **Returns:**
    - Promotion related to coupon represented by line item

    **Deprecated:**
**warning:** A coupon code and its coupon can be associated with
            multiple promotions. Therefore, this method is not
            appropriate anymore. For backward-compatibility, the method
            returns one of the promotions associated with the coupon
            code.

---

### getPromotionID()
- ~~getPromotionID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns the id of the related promotion.

    **Returns:**
    - the id of the related promotion.

    **Deprecated:**
**warning:** A coupon code and it's coupon can be associated with
            multiple promotions. Therefore, this method is not
            appropriate anymore. For backward-compatibility, the method
            returns the ID of one of the promotions associated with
            the coupon code.

---

### getStatusCode()
- getStatusCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : This method provides a detailed error status in case the coupon code of
      this coupon line item instance became invalid.


    **Returns:**
    - Returns APPLIED if coupon is applied, and otherwise one of the
      codes defined in [CouponStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponStatusCodes.md)



---

### isApplied()
- isApplied(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the coupon is currently applied in the basket. A coupon
      line is applied if there exists at least one price adjustment related
      to the coupon line item.


    **Returns:**
    - true if the coupon is currently applied in the basket.


---

### isBasedOnCampaign()
- isBasedOnCampaign(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the line item represents a coupon of a campaign. If the coupon line item represents a custom
      coupon code, the method returns false.



---

### isValid()
- isValid(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Allows to check whether the coupon code of this coupon line item instance
      is valid. Coupon line item is valid, if status code is one of the following:
      
      - [CouponStatusCodes.APPLIED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponStatusCodes.md#applied)
      - [CouponStatusCodes.NO_APPLICABLE_PROMOTION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CouponStatusCodes.md#no_applicable_promotion)


    **Returns:**
    - true if the coupon code is valid, false otherwise.


---


