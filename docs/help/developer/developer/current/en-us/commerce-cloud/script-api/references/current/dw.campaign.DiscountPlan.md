---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4a7310237ce1fc4dd9abe9bdf69e41b476459c69407d79d5c9a4b2f34ff9f5e
title: Class DiscountPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.DiscountPlan.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a1c027cd6670f6a91b909b996213499a861c4b287f65141b1ccd7847b4a21f7
products:
  - B2C Commerce
---

# Class DiscountPlan

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.DiscountPlan](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md)

DiscountPlan represents a set of [Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md)s. Instances of the class are
returned by the [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) when requesting applicable discounts
for a specified set of promotions and a line item container
(see [PromotionMgr.getDiscounts(LineItemCtnr, PromotionPlan)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getdiscountslineitemctnr-promotionplan)).


DiscountPlan provides methods to access the discounts contained in the plan,
add additional discounts to the plan (future) or remove discounts from the plan.


**See Also:**
- [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md)


## Property Summary

| Property | Description |
| --- | --- |
| [approachingOrderDiscounts](#approachingorderdiscounts): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Get the collection of order discounts that the LineItemCtnr "almost"  qualifies for based on the merchandise total in the cart. |
| [bonusDiscounts](#bonusdiscounts): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all bonus discounts contained in the discount plan. |
| [lineItemCtnr](#lineitemctnr): [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md) `(read-only)` | Returns line item container associated with discount plan. |
| [orderDiscounts](#orderdiscounts): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the percentage and amount order discounts contained in the  discount plan. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getApproachingOrderDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getapproachingorderdiscounts)() | Get the collection of order discounts that the LineItemCtnr "almost"  qualifies for based on the merchandise total in the cart. |
| [getApproachingShippingDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getapproachingshippingdiscountsshipment)([Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)) | Get the collection of shipping discounts that the passed shipment  "almost" qualifies for based on the merchandise total in the shipment. |
| [getApproachingShippingDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getapproachingshippingdiscountsshipment-shippingmethod)([Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)) | Get the collection of shipping discounts that the passed shipment  "almost" qualifies for based on the merchandise total in the shipment. |
| [getApproachingShippingDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getapproachingshippingdiscountsshipment-collection)([Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)) | Get the collection of shipping discounts that the passed shipment  "almost" qualifies for based on the merchandise total in the shipment. |
| [getBonusDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getbonusdiscounts)() | Returns all bonus discounts contained in the discount plan. |
| [getLineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getlineitemctnr)() | Returns line item container associated with discount plan. |
| [getOrderDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getorderdiscounts)() | Returns the percentage and amount order discounts contained in the  discount plan. |
| [getProductDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getproductdiscountsproductlineitem)([ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)) | Returns the percentage, amount and fix price discounts associated  with the specified product line item. |
| [getProductShippingDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getproductshippingdiscountsproductlineitem)([ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)) | Returns the product-shipping discounts associated with the specified  product line item. |
| [getShippingDiscounts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#getshippingdiscountsshipment)([Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)) | Returns the percentage, amount and fix price discounts associated with  the specified shipment. |
| [removeDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md#removediscountdiscount)([Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md)) | Removes the specified discount from the discount plan. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### approachingOrderDiscounts
- approachingOrderDiscounts: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Get the collection of order discounts that the LineItemCtnr "almost"
      qualifies for based on the merchandise total in the cart. Nearness is
      controlled by thresholds configured at the promotion level.
      
      
      The collection of returned approaching discounts is ordered by the
      condition threshold of the promotion (e.g. "spend $100 and get 10% off"
      discount is returned before "spend $150 and get 15% off" discount.) A
      discount is not returned if it would be prevented from applying (because
      of compatibility rules) by an order discount already in the DiscountPlan
      or an approaching order discount with a lower condition threshold.



---

### bonusDiscounts
- bonusDiscounts: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all bonus discounts contained in the discount plan.


---

### lineItemCtnr
- lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md) `(read-only)`
  - : Returns line item container associated with discount plan. 
      
      A discount plan is created from and associated with a line item container.
      This method returns the line item container associated with this discount plan.



---

### orderDiscounts
- orderDiscounts: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the percentage and amount order discounts contained in the
      discount plan.



---

## Method Details

### getApproachingOrderDiscounts()
- getApproachingOrderDiscounts(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Get the collection of order discounts that the LineItemCtnr "almost"
      qualifies for based on the merchandise total in the cart. Nearness is
      controlled by thresholds configured at the promotion level.
      
      
      The collection of returned approaching discounts is ordered by the
      condition threshold of the promotion (e.g. "spend $100 and get 10% off"
      discount is returned before "spend $150 and get 15% off" discount.) A
      discount is not returned if it would be prevented from applying (because
      of compatibility rules) by an order discount already in the DiscountPlan
      or an approaching order discount with a lower condition threshold.


    **Returns:**
    - Collection of approaching order discounts ordered by the
              condition threshold of the promotion ascending.



---

### getApproachingShippingDiscounts(Shipment)
- getApproachingShippingDiscounts(shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Get the collection of shipping discounts that the passed shipment
      "almost" qualifies for based on the merchandise total in the shipment.
      Nearness is controlled by thresholds configured at the promotion level.
      
      
      The collection of returned approaching discounts is ordered by the
      condition threshold of the promotion (e.g.
      "spend $100 and get free standard shipping" discount is returned before
      "spend $150 and get free standard shipping" discount.) A discount is not
      returned if it would be prevented from applying (because of compatibility
      rules) by a shipping discount already in the DiscountPlan or an
      approaching shipping discount with a lower condition threshold.


    **Parameters:**
    - shipment - The shipment to calculate approaching discounts for.

    **Returns:**
    - Collection of approaching shipping discounts ordered by the
              condition threshold of the promotion ascending.



---

### getApproachingShippingDiscounts(Shipment, ShippingMethod)
- getApproachingShippingDiscounts(shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), shippingMethod: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Get the collection of shipping discounts that the passed shipment
      "almost" qualifies for based on the merchandise total in the shipment.
      Here "almost" is controlled by thresholds configured at the promotion
      level.
      
      
      This method only returns discounts for shipping promotions which apply to
      the passed shipping method.
      
      
      The collection of returned approaching discounts is ordered by the
      condition threshold of the promotion (e.g.
      "spend $100 and get free standard shipping" discount is returned before
      "spend $150 and get free standard shipping" discount.) A discount is not
      returned if it would be prevented from applying (because of compatibility
      rules) by a shipping discount already in the DiscountPlan or an
      approaching shipping discount with a lower condition threshold.


    **Parameters:**
    - shipment - The shipment to calculate approaching discounts for.
    - shippingMethod - The shipping method to filter by.

    **Returns:**
    - Collection of approaching shipping discounts ordered by the
              condition threshold of the promotion, ascending.



---

### getApproachingShippingDiscounts(Shipment, Collection)
- getApproachingShippingDiscounts(shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), shippingMethods: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Get the collection of shipping discounts that the passed shipment
      "almost" qualifies for based on the merchandise total in the shipment.
      Here "almost" is controlled by thresholds configured at the promotion
      level.
      
      
      This method only returns discounts for shipping promotions which apply to
      one of the passed shipping methods.
      
      
      The collection of returned approaching discounts is ordered by the
      condition threshold of the promotion (e.g.
      "spend $100 and get free standard shipping" discount is returned before
      "spend $150 and get free standard shipping" discount.) A discount is not
      returned if it would be prevented from applying (because of compatibility
      rules) by a shipping discount already in the DiscountPlan or an
      approaching shipping discount with a lower condition threshold.


    **Parameters:**
    - shipment - The shipment to calculate approaching discounts for.
    - shippingMethods - The shipping methods to filter by.

    **Returns:**
    - Collection of approaching shipping discounts ordered by the
              condition threshold of the promotion ascending.



---

### getBonusDiscounts()
- getBonusDiscounts(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all bonus discounts contained in the discount plan.

    **Returns:**
    - All bonus discounts contained in discount plan


---

### getLineItemCtnr()
- getLineItemCtnr(): [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)
  - : Returns line item container associated with discount plan. 
      
      A discount plan is created from and associated with a line item container.
      This method returns the line item container associated with this discount plan.


    **Returns:**
    - Line item container associated with plan


---

### getOrderDiscounts()
- getOrderDiscounts(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the percentage and amount order discounts contained in the
      discount plan.


    **Returns:**
    - Order discounts contained in the discount plan


---

### getProductDiscounts(ProductLineItem)
- getProductDiscounts(productLineItem: [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the percentage, amount and fix price discounts associated
      with the specified product line item. If the specified product line
      item is not contained in the discount plan, an empty collection is
      returned.


    **Parameters:**
    - productLineItem - Product line item

    **Returns:**
    - Discounts associated with specified product line item


---

### getProductShippingDiscounts(ProductLineItem)
- getProductShippingDiscounts(productLineItem: [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the product-shipping discounts associated with the specified
      product line item. If the specified product line item is not contained in
      the discount plan, an empty collection is returned.


    **Parameters:**
    - productLineItem - Product line item

    **Returns:**
    - Product-shipping discounts associated with specified product line
              item



---

### getShippingDiscounts(Shipment)
- getShippingDiscounts(shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the percentage, amount and fix price discounts associated with
      the specified shipment. If the specified shipment is not contained in
      the discount plan, an empty collection is returned.


    **Parameters:**
    - shipment - the shipment for which to fetch discounts.

    **Returns:**
    - Discounts associated with specified shipment


---

### removeDiscount(Discount)
- removeDiscount(discount: [Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md)): void
  - : Removes the specified discount from the discount plan. 
      
      
      This method should only be used for very simple discount scenarios. It
      is not recommended to use the method in case of stacked discounts
      (i.e. multiple order or product discounts), or complex discount types
      like Buy X Get Y or Total Fixed Price, since correct re-calculation of the
      discount plan based on the promotion rules is not guaranteed.


    **Parameters:**
    - discount - Discount to be removed


---


