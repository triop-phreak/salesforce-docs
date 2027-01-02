---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a936616cbac461e5e9c8ec59c0403db7720b35c7c2d970ca2d7b92fbdf3c509
title: Class PromotionPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.PromotionPlan.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0e19156de9d88c332ad517bdfb999a977e378858dcbfe9068d459fbe1f67c30
products:
  - B2C Commerce
---

# Class PromotionPlan

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.PromotionPlan](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md)

PromotionPlan represents a set of [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md) instances and
is used to display active or upcoming promotions on storefront pages, or to
pass it to the [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md) to calculate a
[DiscountPlan](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md) and subsequently apply discounts to a line
item container. Instances of the class are returned by the
[PromotionMgr.getActivePromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivepromotions),
[PromotionMgr.getActiveCustomerPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getactivecustomerpromotions) and
[PromotionMgr.getUpcomingPromotions(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getupcomingpromotionsnumber).


PromotionPlan provides methods to access the promotions in the plan and to
remove promotions from the plan. All methods which return a collection of
promotions sort them by the following ordered criteria:




1. Exclusivity: GLOBAL exclusive promotions first, followed by CLASS   exclusive promotions, and NO exclusive promotions last.
2. Rank: sorted ascending
3. Promotion Class: PRODUCT promotions first, followed by ORDER promotions,   and SHIPPING promotions last.
4. Discount type: Fixed price promotions first, followed by free,   amount-off, percentage-off, and bonus product promotions last.
5. Best discount: Sorted descending. For example, 30% off comes before 20%   off.
6. ID: alphanumeric ascending.


**See Also:**
- [PromotionMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md)


## Constant Summary

| Constant | Description |
| --- | --- |
| [SORT_BY_EXCLUSIVITY](#sort_by_exclusivity): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Constant indicating that a collection of promotions should be sorted  first by exclusivity, then rank, promotion class, etc. |
| [SORT_BY_START_DATE](#sort_by_start_date): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Constant indicating that a collection of promotions should be sorted by  start date ascending. |

## Property Summary

| Property | Description |
| --- | --- |
| [orderPromotions](#orderpromotions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all order promotions contained in this plan. |
| [productPromotions](#productpromotions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all product promotions contained in this plan. |
| [promotions](#promotions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all promotions contained in this plan sorted by exclusivity. |
| [shippingPromotions](#shippingpromotions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all shipping promotions contained in this plan. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getOrderPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getorderpromotions)() | Returns all order promotions contained in this plan. |
| [getPaymentCardPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getpaymentcardpromotionspaymentcard)([PaymentCard](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentCard.md)) | Returns the order promotions explicitly associated to the specified  discounted payment card. |
| [getPaymentMethodPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getpaymentmethodpromotionspaymentmethod)([PaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentMethod.md)) | Returns the order promotions explicitly associated to the specified  discounted payment method. |
| [getProductPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotions)() | Returns all product promotions contained in this plan. |
| [getProductPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)) | Returns the promotions related to the specified product. |
| [getProductPromotionsForDiscountedProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsfordiscountedproductproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)) | Returns the product promotions for which the specified product is a  discounted (and possibly also a qualifying) product. |
| [getProductPromotionsForQualifyingProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsforqualifyingproductproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)) | Returns the product promotions for which the specified product is a  qualifying but NOT a discounted product. |
| [getPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getpromotions)() | Returns all promotions contained in this plan sorted by exclusivity. |
| ~~[getPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getpromotionsproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))~~ | Returns the promotions related to the specified product. |
| [getPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getpromotionsnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns all promotions contained in this plan sorted according to the  specified sort order. |
| [getShippingPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getshippingpromotions)() | Returns all shipping promotions contained in this plan. |
| [getShippingPromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getshippingpromotionsshippingmethod)([ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)) | Returns the shipping promotions related to the specified discounted  shipping method, i.e. |
| [removePromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#removepromotionpromotion)([Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)) | Remove promotion from promotion plan. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### SORT_BY_EXCLUSIVITY

- SORT_BY_EXCLUSIVITY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Constant indicating that a collection of promotions should be sorted
      first by exclusivity, then rank, promotion class, etc.  See class-level
      javadoc for details.  This is the default sort order for methods that
      return a collection of promotions.



---

### SORT_BY_START_DATE

- SORT_BY_START_DATE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Constant indicating that a collection of promotions should be sorted by
      start date ascending. If there is no explicit start date for a promotion
      the start date of its containing Campaign or AB-test is used instead.
      Promotions without a start date are sorted before promotions with a start
      date in the future and after promotions with a start date in the past. In
      case two promotion assignments have the same start date, they are sorted
      by their ID.



---

## Property Details

### orderPromotions
- orderPromotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all order promotions contained in this plan.


---

### productPromotions
- productPromotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all product promotions contained in this plan.


---

### promotions
- promotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all promotions contained in this plan sorted by exclusivity.


---

### shippingPromotions
- shippingPromotions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all shipping promotions contained in this plan.


---

## Method Details

### getOrderPromotions()
- getOrderPromotions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all order promotions contained in this plan.

    **Returns:**
    - The sorted collection of order promotions contained in the promotion plan.


---

### getPaymentCardPromotions(PaymentCard)
- getPaymentCardPromotions(paymentCard: [PaymentCard](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentCard.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the order promotions explicitly associated to the specified
      discounted payment card.
      
      
      This method is usually used to display order promotions along with
      payment card choices.


    **Parameters:**
    - paymentCard - Discounted payment card

    **Returns:**
    - The sorted collection of order promotions associated with the
              specified payment card.



---

### getPaymentMethodPromotions(PaymentMethod)
- getPaymentMethodPromotions(paymentMethod: [PaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentMethod.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the order promotions explicitly associated to the specified
      discounted payment method.
      
      
      This method is usually used to display order promotions along with
      payment method choices.


    **Parameters:**
    - paymentMethod - Discounted payment method

    **Returns:**
    - The sorted collection of order promotions associated with the
              specified payment method.



---

### getProductPromotions()
- getProductPromotions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all product promotions contained in this plan.

    **Returns:**
    - The sorted collection of product promotions contained in the promotion plan.


---

### getProductPromotions(Product)
- getProductPromotions(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the promotions related to the specified product. 
      
      The method returns all promotions where the product is either a
      qualifying product, or a discounted product, or both. It also returns
      promotions where the specified product is a bonus product.
      
      
      This method is usually used to display product promotions on a product
      details page.
      
      
      If a master product is passed, then this method will return promotions
      which are relevant for the master itself or at least one of its variants.


    **Parameters:**
    - product - Product associated with promotion

    **Returns:**
    - The sorted collection of promotions related to specified
              discounted product.



---

### getProductPromotionsForDiscountedProduct(Product)
- getProductPromotionsForDiscountedProduct(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the product promotions for which the specified product is a
      discounted (and possibly also a qualifying) product. It also returns
      promotions where the specified product is a bonus product.
      
      
      This method is usually used to display product promotions on a product
      details page when separate callout messages are defined depending on if
      the product is a qualifying or discounted product for the promotion.
      
      
      If a master product is passed, then this method will return promotions
      for which the master product itself or at least one of its product's
      variants is a discounted product.


    **Parameters:**
    - product - The discounted product.

    **Returns:**
    - Product promotions related to the specified discounted product.


---

### getProductPromotionsForQualifyingProduct(Product)
- getProductPromotionsForQualifyingProduct(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the product promotions for which the specified product is a
      qualifying but NOT a discounted product.
      
      
      This method is usually used to display product promotions on a product
      details page when separate callout messages are defined depending on if
      the product is a qualifying or discounted product for the promotion.
      
      
      If a master product is passed, then this method will return promotions
      for which the master product itself or at least one of its product's
      variants is a qualifying product.


    **Parameters:**
    - product - The qualifying product.

    **Returns:**
    - Product promotions related to the specified qualifying product.


---

### getPromotions()
- getPromotions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all promotions contained in this plan sorted by exclusivity.

    **Returns:**
    - The sorted collection of promotions contained in the promotion plan.


---

### getPromotions(Product)
- ~~getPromotions(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns the promotions related to the specified product. 
      
      The method returns all promotions where the product is either
      a qualifying product, or a discounted product, or both. It also
      returns promotions where the specified product is a bonus product.
      
      
      This method is usually used to display product promotions on a
      product details page.


    **Parameters:**
    - product - Product associated with promotion

    **Returns:**
    - The sorted collection of promotions related to the specified discounted product.

    **Deprecated:**
**warning:** Use [getProductPromotions(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotionsproduct)

---

### getPromotions(Number)
- getPromotions(sortOrder: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all promotions contained in this plan sorted according to the
      specified sort order. If the passed sort order is invalid, then the
      returned promotions will be sorted by exclusivity.


    **Parameters:**
    - sortOrder - the sort order to use. Must be SORT\_BY\_EXCLUSIVITY or             SORT\_BY\_START\_DATE. If an invalid value is passed,             SORT\_BY\_EXCLUSIVITY is used.

    **Returns:**
    - The sorted collection of promotions contained in the promotion
              plan.



---

### getShippingPromotions()
- getShippingPromotions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all shipping promotions contained in this plan.

    **Returns:**
    - The sorted collection of shipping promotions contained in promotion plan.


---

### getShippingPromotions(ShippingMethod)
- getShippingPromotions(shippingMethod: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the shipping promotions related to the specified discounted
      shipping method, i.e. the returned promotions apply a discount on
      the specified shipping method.
      
      
      This method is usually used to display shipping promotions along with
      shipping methods.


    **Parameters:**
    - shippingMethod - Discounted shipping method

    **Returns:**
    - The sorted collection of shipping promotions with specified method as discounted method.


---

### removePromotion(Promotion)
- removePromotion(promotion: [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)): void
  - : Remove promotion from promotion plan. 
      
      Please note that this is the only way to remove promotions from the
      plan, i.e. removing promotions from the collections returned
      by methods such as [getProductPromotions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionPlan.md#getproductpromotions) has no effect
      on the promotion plan.


    **Parameters:**
    - promotion - Promotion to remove from promotion plan


---


