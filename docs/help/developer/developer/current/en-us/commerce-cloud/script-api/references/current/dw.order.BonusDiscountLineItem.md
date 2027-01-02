---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da69666d1db57f77f53772e9f63b6a58a9042fee5e24e3cbbe34aff9c6923f40
title: Class BonusDiscountLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.BonusDiscountLineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b60720ec4569f6a7b64ec1cb07287b90f9f8634935097bd8b1fc1f691450adef
products:
  - B2C Commerce
---

# Class BonusDiscountLineItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.BonusDiscountLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md)

Line item representing an applied [BonusChoiceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md) in a LineItemCtnr. This type of line item
can only be created by the B2C Commerce promotions engine when applying a BonusChoiceDiscount.
A BonusDiscountLineItem is basically a placeholder in the cart which entitles a customer to add one or more bonus
products to his basket from a configured list of products. Merchants typically display this type of line item in the
cart by showing the corresponding promotion callout message. They typically provide links to the bonus products that
the customer can choose from. This line item can be removed from the cart but will be re-added each time the
promotions engine re-applies discounts. Merchants may however add custom logic to show/hide this line item since it
just a placeholder and not an actual product line item.


The number of products that a customer is allowed to choose from is determined by [getMaxBonusItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getmaxbonusitems). The
collection of products the customer can choose from is determined by [getBonusProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproducts). When a customer
chooses a bonus product in the storefront, it is necessary to use the `AddBonusProductToBasket` pipelet
instead of the usual `AddProductToBasket` pipelet, in order to associate this BonusDiscountLineItem with
the newly created bonus ProductLineItem. Alternatively, the API method
[LineItemCtnr.createBonusProductLineItem(BonusDiscountLineItem, Product, ProductOptionModel, Shipment)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createbonusproductlineitembonusdiscountlineitem-product-productoptionmodel-shipment)
can be used instead. The system does proper validations in order to prevent incorrect or too many bonus products from
being associated with this BonusDiscountLineItem. Once a customer has selected bonus products, the product line items
representing the chosen bonus products can be retrieved with [getBonusProductLineItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproductlineitems).


**See Also:**
- [BonusChoiceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md)


## Property Summary

| Property | Description |
| --- | --- |
| [bonusChoiceRuleBased](#bonuschoicerulebased): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns whether the promotion that triggered the creation of this line item uses a rule to determine the list of  bonus products. |
| [bonusProductLineItems](#bonusproductlineitems): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Get the product line items in the current LineItemCtnr representing the  bonus products that the customer has selected for this discount. |
| [bonusProducts](#bonusproducts): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Get the list of bonus products which the customer is allowed to choose  from for this discount. |
| [couponLineItem](#couponlineitem): [CouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md) `(read-only)` | Get the coupon line item associated with this discount. |
| [maxBonusItems](#maxbonusitems): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Get the maximum number of bonus items that the customer is permitted to  select for this bonus discount. |
| [promotion](#promotion): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md) `(read-only)` | Get the promotion associated with this discount. |
| [promotionID](#promotionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the promotion ID associated with this discount. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getBonusProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproductlineitems)() | Get the product line items in the current LineItemCtnr representing the  bonus products that the customer has selected for this discount. |
| [getBonusProductPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproductpriceproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)) | Get the effective price for the passed bonus product. |
| [getBonusProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproducts)() | Get the list of bonus products which the customer is allowed to choose  from for this discount. |
| [getCouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getcouponlineitem)() | Get the coupon line item associated with this discount. |
| [getMaxBonusItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getmaxbonusitems)() | Get the maximum number of bonus items that the customer is permitted to  select for this bonus discount. |
| [getPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getpromotion)() | Get the promotion associated with this discount. |
| [getPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getpromotionid)() | Get the promotion ID associated with this discount. |
| [isBonusChoiceRuleBased](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#isbonuschoicerulebased)() | Returns whether the promotion that triggered the creation of this line item uses a rule to determine the list of  bonus products. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### bonusChoiceRuleBased
- bonusChoiceRuleBased: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether the promotion that triggered the creation of this line item uses a rule to determine the list of
      bonus products.
      
      
      If the promotion is rule based, then a ProductSearchModel should be used to return the bonus products the
      customer may choose from, as the methods that return lists will return nothing. See [getBonusProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproducts)



---

### bonusProductLineItems
- bonusProductLineItems: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Get the product line items in the current LineItemCtnr representing the
      bonus products that the customer has selected for this discount.


    **See Also:**
    - [LineItemCtnr.createBonusProductLineItem(BonusDiscountLineItem, Product, ProductOptionModel, Shipment)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createbonusproductlineitembonusdiscountlineitem-product-productoptionmodel-shipment)


---

### bonusProducts
- bonusProducts: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Get the list of bonus products which the customer is allowed to choose
      from for this discount. This list is configured by a merchant entering a
      list of SKUs for the discount. Products which do not exist in the system,
      or are offline, or are not assigned to a category in the site catalog are
      filtered out. Unavailable (i.e. out-of-stock) products are NOT filtered
      out. This allows merchants to display out-of-stock bonus products with
      appropriate messaging.
      
      
      If the promotion which triggered this discount does not exist, or this
      promotion is rule based, then this method returns an empty list.
      
      
      If the promotion is rule based, then this method will return an empty list.
      A ProductSearchModel should be used to return the bonus products the
      customer may choose from instead. See
      [ProductSearchModel.PROMOTION_PRODUCT_TYPE_BONUS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#promotion_product_type_bonus) and
      [ProductSearchModel.setPromotionID(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidstring)
      
      
      If a returned product is a master product, the customer is entitled to
      choose from any variant. If the product is an option product, the
      customer is entitled to choose any value for each option. Since the
      promotions engine does not touch the value of the product option line
      items, it is the responsibility of custom code to set option prices.



---

### couponLineItem
- couponLineItem: [CouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md) `(read-only)`
  - : Get the coupon line item associated with this discount.


---

### maxBonusItems
- maxBonusItems: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Get the maximum number of bonus items that the customer is permitted to
      select for this bonus discount.
      
      
      If the promotion which triggered this discount does not exist, then this
      method returns 0.



---

### promotion
- promotion: [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md) `(read-only)`
  - : Get the promotion associated with this discount.


---

### promotionID
- promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the promotion ID associated with this discount.


---

## Method Details

### getBonusProductLineItems()
- getBonusProductLineItems(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Get the product line items in the current LineItemCtnr representing the
      bonus products that the customer has selected for this discount.


    **Returns:**
    - The selected product line items, never null.

    **See Also:**
    - [LineItemCtnr.createBonusProductLineItem(BonusDiscountLineItem, Product, ProductOptionModel, Shipment)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createbonusproductlineitembonusdiscountlineitem-product-productoptionmodel-shipment)


---

### getBonusProductPrice(Product)
- getBonusProductPrice(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Get the effective price for the passed bonus product. This is expected to
      be one of the products returned by [getBonusProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproducts) with one
      exception: If a master product is configured as a bonus product, this
      implies that a customer may choose from any of its variants. In this
      case, it is allowed to pass in a variant to this method and a price will
      be returned. If the passed product is not a valid bonus product, this
      method throws an exception.


    **Parameters:**
    - product - The bonus product to retrieve a price for, must not be             null.

    **Returns:**
    - The price of the passed bonus product as a Number.


---

### getBonusProducts()
- getBonusProducts(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Get the list of bonus products which the customer is allowed to choose
      from for this discount. This list is configured by a merchant entering a
      list of SKUs for the discount. Products which do not exist in the system,
      or are offline, or are not assigned to a category in the site catalog are
      filtered out. Unavailable (i.e. out-of-stock) products are NOT filtered
      out. This allows merchants to display out-of-stock bonus products with
      appropriate messaging.
      
      
      If the promotion which triggered this discount does not exist, or this
      promotion is rule based, then this method returns an empty list.
      
      
      If the promotion is rule based, then this method will return an empty list.
      A ProductSearchModel should be used to return the bonus products the
      customer may choose from instead. See
      [ProductSearchModel.PROMOTION_PRODUCT_TYPE_BONUS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#promotion_product_type_bonus) and
      [ProductSearchModel.setPromotionID(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidstring)
      
      
      If a returned product is a master product, the customer is entitled to
      choose from any variant. If the product is an option product, the
      customer is entitled to choose any value for each option. Since the
      promotions engine does not touch the value of the product option line
      items, it is the responsibility of custom code to set option prices.


    **Returns:**
    - An ordered list of bonus products that the customer may choose
              from for this discount.



---

### getCouponLineItem()
- getCouponLineItem(): [CouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md)
  - : Get the coupon line item associated with this discount.

    **Returns:**
    - The coupon line item associated with this discount, or null if it no
              longer exists or there is no one.



---

### getMaxBonusItems()
- getMaxBonusItems(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Get the maximum number of bonus items that the customer is permitted to
      select for this bonus discount.
      
      
      If the promotion which triggered this discount does not exist, then this
      method returns 0.


    **Returns:**
    - The maximum number of bonus items that the customer is permitted
              to select for this bonus discount, or 0 if the promotion no
              longer exists.



---

### getPromotion()
- getPromotion(): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)
  - : Get the promotion associated with this discount.

    **Returns:**
    - The promotion associated with this discount, or null if it no
              longer exists.



---

### getPromotionID()
- getPromotionID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the promotion ID associated with this discount.

    **Returns:**
    - The promotion ID associated with this discount, never null.


---

### isBonusChoiceRuleBased()
- isBonusChoiceRuleBased(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the promotion that triggered the creation of this line item uses a rule to determine the list of
      bonus products.
      
      
      If the promotion is rule based, then a ProductSearchModel should be used to return the bonus products the
      customer may choose from, as the methods that return lists will return nothing. See [getBonusProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md#getbonusproducts)


    **Returns:**
    - If the promotion no longer exists, then null, otherwise, true if the promotion that triggered the
              creation of this line item uses a rule to determine the bonus products to choose from.



---


