---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c434f7596b29e4ef458dcd5abe756ea9042ff07b093eb0ba3d1919ed48872f4
title: Class BonusChoiceDiscount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.BonusChoiceDiscount.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98b38310fab453fb653d05cff1b748cc0ffae5c26d4b82acb4700ea1ba2daf63
products:
  - B2C Commerce
---

# Class BonusChoiceDiscount

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md)
    - [dw.campaign.BonusChoiceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md)

Represents a _choice of bonus products_ discount in the discount plan,
for example "Choose 3 DVDs from a list of 20 options with your purchase of
any DVD player."



## Property Summary

| Property | Description |
| --- | --- |
| [bonusProducts](#bonusproducts): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Get the list of bonus products which the customer is allowed to choose  from for this discount. |
| [maxBonusItems](#maxbonusitems): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the maximum number of bonus items that a customer is entitled to  select for this discount. |
| [ruleBased](#rulebased): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if this is a "rule based" bonus choice discount. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getBonusProductPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getbonusproductpriceproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)) | Get the effective price for the passed bonus product. |
| [getBonusProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getbonusproducts)() | Get the list of bonus products which the customer is allowed to choose  from for this discount. |
| [getMaxBonusItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getmaxbonusitems)() | Returns the maximum number of bonus items that a customer is entitled to  select for this discount. |
| [isRuleBased](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#isrulebased)() | Returns true if this is a "rule based" bonus choice discount. |

### Methods inherited from class Discount

[getItemPromotionTiers](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getitempromotiontiers), [getPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotion), [getPromotionTier](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotiontier), [getQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getquantity), [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#gettype)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### bonusProducts
- bonusProducts: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Get the list of bonus products which the customer is allowed to choose
      from for this discount. This list is configured by a merchant entering a
      list of SKUs for the discount. Products which do not exist in the system,
      or are offline, or are not assigned to a category in the site catalog are
      filtered out. Unavailable (i.e. out-of-stock) products are NOT filtered
      out. This allows merchants to display out-of-stock bonus products with
      appropriate messaging.
      
      
      If a returned product is a master product, the customer is entitled to
      choose from any variant. If the product is an option product, the
      customer is entitled to choose any value for each option. Since the
      promotions engine does not touch the value of the product option line
      items, it is the responsibility of custom code to set option prices.
      
      
      If the promotion is rule based, then this method will return an empty list.
      A ProductSearchModel should be used to return the bonus products the
      customer may choose from instead. See
      [ProductSearchModel.PROMOTION_PRODUCT_TYPE_BONUS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#promotion_product_type_bonus) and
      [ProductSearchModel.setPromotionID(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidstring)



---

### maxBonusItems
- maxBonusItems: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the maximum number of bonus items that a customer is entitled to
      select for this discount.



---

### ruleBased
- ruleBased: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if this is a "rule based" bonus choice discount.
      For such discounts, there is no static list of bonus products
      associated with the discount but rather a discounted product
      rule associated with the promotion which defines the bonus
      products. To retrieve the list of selectable bonus products for
      display in the storefront, it is necessary to search for the
      bonus products using the [ProductSearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md)
      API since the method [getBonusProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getbonusproducts) in this class
      will always return an empty list. Furthermore, for rule based
      bonus-choice discounts, [getBonusProductPrice(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getbonusproductpriceproduct)
      will always return a price of 0.00 for bonus products.



---

## Method Details

### getBonusProductPrice(Product)
- getBonusProductPrice(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Get the effective price for the passed bonus product. This is expected to
      be one of the products returned by [getBonusProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getbonusproducts) with one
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
      
      
      If a returned product is a master product, the customer is entitled to
      choose from any variant. If the product is an option product, the
      customer is entitled to choose any value for each option. Since the
      promotions engine does not touch the value of the product option line
      items, it is the responsibility of custom code to set option prices.
      
      
      If the promotion is rule based, then this method will return an empty list.
      A ProductSearchModel should be used to return the bonus products the
      customer may choose from instead. See
      [ProductSearchModel.PROMOTION_PRODUCT_TYPE_BONUS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#promotion_product_type_bonus) and
      [ProductSearchModel.setPromotionID(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidstring)


    **Returns:**
    - An ordered list of bonus products that the customer may choose
              from for this discount.



---

### getMaxBonusItems()
- getMaxBonusItems(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the maximum number of bonus items that a customer is entitled to
      select for this discount.


    **Returns:**
    - The maximum number of bonus items that this discount permits a
              customer to select.



---

### isRuleBased()
- isRuleBased(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this is a "rule based" bonus choice discount.
      For such discounts, there is no static list of bonus products
      associated with the discount but rather a discounted product
      rule associated with the promotion which defines the bonus
      products. To retrieve the list of selectable bonus products for
      display in the storefront, it is necessary to search for the
      bonus products using the [ProductSearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md)
      API since the method [getBonusProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getbonusproducts) in this class
      will always return an empty list. Furthermore, for rule based
      bonus-choice discounts, [getBonusProductPrice(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md#getbonusproductpriceproduct)
      will always return a price of 0.00 for bonus products.


    **Returns:**
    - True if this is a rule-based bonus-choice discount, or
              false if this discount defines a simple static list of
              bonus products.



---


