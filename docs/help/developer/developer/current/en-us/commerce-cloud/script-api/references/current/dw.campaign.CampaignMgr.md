---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52a3b3221fb7ef3d97abb9f012b498fc2e6a09e2e3890f3bd23c9c6f830850cc
title: Class CampaignMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.CampaignMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c93eaf2184fe10c1230bb2320e53c9908c1b2174a062c80d8b067e7c72bbf29
products:
  - B2C Commerce
---

# Class CampaignMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.CampaignMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md)

CampaignMgr provides static methods for managing campaign-specific operations
such as accessing promotions or updating promotion line items.


**Deprecated:**
**warning:** Use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) instead.

## Property Summary

| Property | Description |
| --- | --- |
| ~~[applicablePromotions](#applicablepromotions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~ `(read-only)` | Returns the enabled promotions of active campaigns applicable for the  current customer and source code. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| ~~static [applyBonusPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applybonuspromotionslineitemctnr-collection)([LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md))~~ | This method has been deprecated and should not be used anymore. |
| ~~static [applyOrderPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applyorderpromotionslineitemctnr-collection)([LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md))~~ | Applies the applicable order promotions in the specified collection to the  specified line item container. |
| ~~static [applyProductPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applyproductpromotionslineitemctnr-collection)([LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md))~~ | Applies all applicable product promotions in the specified collection to the  specified line item container. |
| ~~static [applyShippingPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applyshippingpromotionslineitemctnr-collection)([LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md))~~ | Applies all applicable shipping promotions in the specified collection to  the specified line item container. |
| ~~static [getApplicableConditionalPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getapplicableconditionalpromotionsproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))~~ | Returns the enabled promotions of active campaigns applicable for the  current customer and source code for which the specified product  is a qualifiying product. |
| ~~static [getApplicablePromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getapplicablepromotions)()~~ | Returns the enabled promotions of active campaigns applicable for the  current customer and source code. |
| ~~static [getApplicablePromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getapplicablepromotionsproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))~~ | Returns the enabled promotions of active campaigns applicable for the  current customer and source code for which the specified product is  a discounted product. |
| ~~static [getApplicablePromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getapplicablepromotionslineitemctnr)([LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md))~~ | Returns the enabled promotions of active campaigns applicable for the  current customer, source code and any coupon contained in the specified  line item container. |
| ~~static [getCampaignByID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getcampaignbyidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns the campaign identified by the specified ID. |
| ~~static [getConditionalPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getconditionalpromotionsproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))~~ | Returns the enabled promotions of active campaigns for which the  specified product is a qualifiying product. |
| ~~static [getPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getpromotionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns the promotion associated with the specified coupon code. |
| ~~static [getPromotionByCouponCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getpromotionbycouponcodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns the promotion associated with the specified coupon code. |
| ~~static [getPromotionByID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getpromotionbyidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns the promotion identified by the specified ID. |
| ~~static [getPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getpromotionsproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))~~ | Returns the enabled promotions of active campaigns for which the  specified product is a discounted product. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### applicablePromotions
- ~~applicablePromotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~ `(read-only)`
  - : Returns the enabled promotions of active campaigns applicable for the
      current customer and source code.
      
      
      Note that this method does not return any coupon-based promotions.


    **Deprecated:**
**warning:** Use [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
             [PromotionPlan.getPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getpromotions)

---

## Method Details

### applyBonusPromotions(LineItemCtnr, Collection)
- ~~static applyBonusPromotions(lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), promotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : This method has been deprecated and should not be used anymore.
      Instead, use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) to apply promotions to
      line item containers.
      
      
      The method does nothing, since bonus promotions  are applied as product
      or order promotions using methods
      [applyProductPromotions(LineItemCtnr, Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applyproductpromotionslineitemctnr-collection) and
      [applyOrderPromotions(LineItemCtnr, Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applyorderpromotionslineitemctnr-collection).
      
      
      The method returns 'true' if any the line item container contains
      any bonus product line items, and otherwise false.


    **Parameters:**
    - lineItemCtnr - Basket or order
    - promotions - Parameter not used, can be null

    **Returns:**
    - True if line item container contains bonus product line items, else false

    **Deprecated:**
**warning:** Use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) instead.

---

### applyOrderPromotions(LineItemCtnr, Collection)
- ~~static applyOrderPromotions(lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), promotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Applies the applicable order promotions in the specified collection to the
      specified line item container.
      
      
      This method has been deprecated and should not be used anymore.
      Instead, use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) to apply promotions to
      line item containers.
      
      
      Note that the method does also apply any bonus discounts defined
      as order promotions (see also [applyBonusPromotions(LineItemCtnr, Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applybonuspromotionslineitemctnr-collection)).


    **Parameters:**
    - lineItemCtnr - basket or order
    - promotions - list of all promotions to be applied

    **Returns:**
    - true if changes were made to the line item container, false otherwise.

    **Deprecated:**
**warning:** Use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md)

---

### applyProductPromotions(LineItemCtnr, Collection)
- ~~static applyProductPromotions(lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), promotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Applies all applicable product promotions in the specified collection to the
      specified line item container.
      
      
      This method has been deprecated and should not be used anymore.
      Instead, use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) to apply promotions to
      line item containers.
      
      
      Note that the method does also apply any bonus discounts defined
      as product promotions (see also [applyBonusPromotions(LineItemCtnr, Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#applybonuspromotionslineitemctnr-collection)).


    **Parameters:**
    - lineItemCtnr - basket or order
    - promotions - list of all promotions to be applied

    **Returns:**
    - true if changes were made to the line item container, false otherwise.

    **Deprecated:**
**warning:** Use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md)

---

### applyShippingPromotions(LineItemCtnr, Collection)
- ~~static applyShippingPromotions(lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md), promotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Applies all applicable shipping promotions in the specified collection to
      the specified line item container.
      
      
      This method has been deprecated and should not be used anymore.
      Instead, use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) to apply promotions to
      line item containers.


    **Parameters:**
    - lineItemCtnr - basket or order
    - promotions - list of all promotions to be applied

    **Returns:**
    - true if changes were made to the line item container, false otherwise.

    **Deprecated:**
**warning:** Use [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md)

---

### getApplicableConditionalPromotions(Product)
- ~~static getApplicableConditionalPromotions(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns the enabled promotions of active campaigns applicable for the
      current customer and source code for which the specified product
      is a qualifiying product.
      
      
      As a replacement of this deprecated method, use
      [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct).
      Unlike [getApplicableConditionalPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getapplicableconditionalpromotionsproduct),
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)
      returns all promotions related to the specified product, regardless
      of whether the product is qualifying, discounted, or both, and
      also returns promotions where the product is a bonus product.


    **Parameters:**
    - product - Qualifying product

    **Returns:**
    - List of active promotions

    **Deprecated:**
**warning:** Use [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
                 [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)

---

### getApplicablePromotions()
- ~~static getApplicablePromotions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns the enabled promotions of active campaigns applicable for the
      current customer and source code.
      
      
      Note that this method does not return any coupon-based promotions.


    **Returns:**
    - List of active promotions

    **Deprecated:**
**warning:** Use [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
             [PromotionPlan.getPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getpromotions)

---

### getApplicablePromotions(Product)
- ~~static getApplicablePromotions(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns the enabled promotions of active campaigns applicable for the
      current customer and source code for which the specified product is
      a discounted product.
      
      
      Note that this method does not return any coupon-based promotions.
      
      
      As a replacement of this deprecated method, use
      [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct).
      Unlike [getApplicablePromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getapplicablepromotionsproduct),
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)
      returns all promotions related to the specified product, regardless
      of whether the product is qualifying, discounted, or both, and
      also returns promotions where the product is a bonus product.


    **Parameters:**
    - product - The product whose promotions are returned.

    **Returns:**
    - A list of promotions

    **Deprecated:**
**warning:** Use [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
                 [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)

---

### getApplicablePromotions(LineItemCtnr)
- ~~static getApplicablePromotions(lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns the enabled promotions of active campaigns applicable for the
      current customer, source code and any coupon contained in the specified
      line item container.
      
      
      Note that although the method has been deprecated, no replacement
      method is provided.


    **Parameters:**
    - lineItemCtnr - the basket or order

    **Returns:**
    - list of all applicable promotion for the given basket or order

    **Deprecated:**
**warning:** There is no replacement for this method.

---

### getCampaignByID(String)
- ~~static getCampaignByID(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Campaign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Campaign.md)~~
  - : Returns the campaign identified by the specified ID.

    **Parameters:**
    - id - Campaign ID

    **Returns:**
    - Campaign or null if not found

    **Deprecated:**
**warning:** Use [PromotionMgr.getCampaign(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getcampaignstring)

---

### getConditionalPromotions(Product)
- ~~static getConditionalPromotions(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns the enabled promotions of active campaigns for which the
      specified product is a qualifiying product. 
      
      Note that the method also returns coupon-based promotions.
      
      
      As a replacement of this deprecated method, use
      [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct).
      Unlike [getConditionalPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getconditionalpromotionsproduct),
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)
      returns all promotions related to the specified product, regardless
      of whether the product is qualifying, discounted, or both, and
      also returns promotions where the product is a bonus product.


    **Parameters:**
    - product - The product whose conditional promotions are returned.

    **Returns:**
    - A list of promotions

    **Deprecated:**
**warning:** Use [PromotionMgr.getActivePromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivepromotions) and
                 [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)

---

### getPromotion(String)
- ~~static getPromotion(couponCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)~~
  - : Returns the promotion associated with the specified coupon code.

    **Parameters:**
    - couponCode - The coupon code used to lookup the promotion

    **Returns:**
    - The resolved promotion object or null if none was found

    **Deprecated:**
**warning:** Coupons are now related to multiple promotions. Method
                  returns the first promotion associated with the coupon
                  code in case of multiple assigned promotions.

---

### getPromotionByCouponCode(String)
- ~~static getPromotionByCouponCode(couponCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)~~
  - : Returns the promotion associated with the specified coupon code.

    **Parameters:**
    - couponCode - Coupon code

    **Returns:**
    - The associated promotion or null

    **Deprecated:**
**warning:** Coupons are now related to multiple promotions. Method
                  returns the first promotion associated with the coupon
                  in case of multiple assigned promotions

---

### getPromotionByID(String)
- ~~static getPromotionByID(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)~~
  - : Returns the promotion identified by the specified ID.

    **Parameters:**
    - id - Promotion ID

    **Returns:**
    - Promotion or null if not found

    **Deprecated:**
**warning:** Use [PromotionMgr.getPromotion(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getpromotionstring)

---

### getPromotions(Product)
- ~~static getPromotions(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns the enabled promotions of active campaigns for which the
      specified product is a discounted product. 
      
      Note that method does only return promotions based on customer groups
      or source codes.
      
      
      As a replacement of this deprecated method, use
      [PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct).
      Unlike [getPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.CampaignMgr.md#getpromotionsproduct),
      [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)
      returns all promotions related to the specified product, regardless
      of whether the product is qualifying, discounted, or both, and
      also returns promotions where the product is a bonus product.


    **Parameters:**
    - product - Discounted product

    **Returns:**
    - List of promotions

    **Deprecated:**
**warning:** Use [PromotionMgr.getActivePromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivepromotions) and
                 [PromotionPlan.getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)

---


