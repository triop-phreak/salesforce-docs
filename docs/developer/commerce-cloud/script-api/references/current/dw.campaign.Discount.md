---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84df228642fb2ff9e6a0a5515143df33cbe7ded68109366c23c6cc28451b84dc
title: Class Discount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.Discount.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df9edeef364b280cae9d091c3fbc1915019a58c251c94244bfa6ad7f4bb80d0
products:
  - B2C Commerce
---

# Class Discount

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md)

Superclass of all specific discount classes.


## All Known Subclasses
[AmountDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.AmountDiscount.md), [BonusChoiceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusChoiceDiscount.md), [BonusDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.BonusDiscount.md), [FixedPriceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.FixedPriceDiscount.md), [FixedPriceShippingDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.FixedPriceShippingDiscount.md), [FreeDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.FreeDiscount.md), [FreeShippingDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.FreeShippingDiscount.md), [PercentageDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PercentageDiscount.md), [PercentageOptionDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PercentageOptionDiscount.md), [PriceBookPriceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PriceBookPriceDiscount.md), [TotalFixedPriceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.TotalFixedPriceDiscount.md)
## Constant Summary

| Constant | Description |
| --- | --- |
| [TYPE_AMOUNT](#type_amount): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AMOUNT" | Constant representing discounts of type _amount_. |
| [TYPE_BONUS](#type_bonus): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BONUS" | Constant representing discounts of type _bonus_. |
| [TYPE_BONUS_CHOICE](#type_bonus_choice): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BONUS_CHOICE" | Constant representing discounts of type _bonus choice_. |
| [TYPE_FIXED_PRICE](#type_fixed_price): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FIXED_PRICE" | Constant representing discounts of type _fixed-price_. |
| [TYPE_FIXED_PRICE_SHIPPING](#type_fixed_price_shipping): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FIXED_PRICE_SHIPPING" | Constant representing discounts of type _fixed price shipping_. |
| [TYPE_FREE](#type_free): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FREE" | Constant representing discounts of type _free_. |
| [TYPE_FREE_SHIPPING](#type_free_shipping): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FREE_SHIPPING" | Constant representing discounts of type _free shipping_. |
| [TYPE_PERCENTAGE](#type_percentage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PERCENTAGE" | Constant representing discounts of type _percentage_. |
| [TYPE_PERCENTAGE_OFF_OPTIONS](#type_percentage_off_options): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PERCENTAGE_OFF_OPTIONS" | Constant representing discounts of type _percent off options_. |
| [TYPE_PRICEBOOK_PRICE](#type_pricebook_price): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PRICE_BOOK_PRICE" | Constant representing discounts of type _price book price_. |
| [TYPE_TOTAL_FIXED_PRICE](#type_total_fixed_price): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TOTAL_FIXED_PRICE" | Constant representing discounts of type _total fixed price_. |

## Property Summary

| Property | Description |
| --- | --- |
| [itemPromotionTiers](#itempromotiontiers): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Returns the tier index by quantity Id of Product promotion. |
| [promotion](#promotion): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md) `(read-only)` | Returns the promotion this discount is based on. |
| [promotionTier](#promotiontier): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the tier index for promotion at order level or bonus product. |
| [quantity](#quantity): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the quantity of the discount. |
| [type](#type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the type of the discount. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getItemPromotionTiers](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getitempromotiontiers)() | Returns the tier index by quantity Id of Product promotion. |
| [getPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotion)() | Returns the promotion this discount is based on. |
| [getPromotionTier](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotiontier)() | Returns the tier index for promotion at order level or bonus product. |
| [getQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getquantity)() | Returns the quantity of the discount. |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#gettype)() | Returns the type of the discount. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### TYPE_AMOUNT

- TYPE_AMOUNT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AMOUNT"
  - : Constant representing discounts of type _amount_.


---

### TYPE_BONUS

- TYPE_BONUS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BONUS"
  - : Constant representing discounts of type _bonus_.


---

### TYPE_BONUS_CHOICE

- TYPE_BONUS_CHOICE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BONUS_CHOICE"
  - : Constant representing discounts of type _bonus choice_.


---

### TYPE_FIXED_PRICE

- TYPE_FIXED_PRICE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FIXED_PRICE"
  - : Constant representing discounts of type _fixed-price_.


---

### TYPE_FIXED_PRICE_SHIPPING

- TYPE_FIXED_PRICE_SHIPPING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FIXED_PRICE_SHIPPING"
  - : Constant representing discounts of type _fixed price shipping_.


---

### TYPE_FREE

- TYPE_FREE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FREE"
  - : Constant representing discounts of type _free_.


---

### TYPE_FREE_SHIPPING

- TYPE_FREE_SHIPPING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FREE_SHIPPING"
  - : Constant representing discounts of type _free shipping_.


---

### TYPE_PERCENTAGE

- TYPE_PERCENTAGE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PERCENTAGE"
  - : Constant representing discounts of type _percentage_.


---

### TYPE_PERCENTAGE_OFF_OPTIONS

- TYPE_PERCENTAGE_OFF_OPTIONS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PERCENTAGE_OFF_OPTIONS"
  - : Constant representing discounts of type _percent off options_.


---

### TYPE_PRICEBOOK_PRICE

- TYPE_PRICEBOOK_PRICE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PRICE_BOOK_PRICE"
  - : Constant representing discounts of type _price book price_.


---

### TYPE_TOTAL_FIXED_PRICE

- TYPE_TOTAL_FIXED_PRICE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TOTAL_FIXED_PRICE"
  - : Constant representing discounts of type _total fixed price_.


---

## Property Details

### itemPromotionTiers
- itemPromotionTiers: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns the tier index by quantity Id of Product promotion. ProductLineItems may have more than one quantity, but
      not all items of that SKU may have received the same tier of promotion. Each quantity of the ProductLineItem is
      indexed from 1 to n, where n is the quantity of the ProductLineItem, and this method returns a mapping from that
      quantity index to the index of tier of the promotion that item received. For more information about tier indexes,
      see [getPromotionTier()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotiontier)  method.


    **See Also:**
    - [getPromotionTier()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotiontier)


---

### promotion
- promotion: [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md) `(read-only)`
  - : Returns the promotion this discount is based on.


---

### promotionTier
- promotionTier: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the tier index for promotion at order level or bonus product.
      Promotion tiers are always evaluated in the order of the highest threshold (e.g. quantity, or amount)
      to the lowest threshold. The tier that is evaluated first (i.e. the highest quantity or amount) is indexed as 0,
      the next tier 1, etc. The lowest tier will have index n - 1, where n is the total number of tiers.



---

### quantity
- quantity: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the quantity of the discount. This quantity specifies how often
      this discount applies to its target object. For example, a 10% off
      discount with quantity 2 associated to a product line item with
      quantity 3 is applied to two items of the product line item. 
      
      Discounts of order and shipping promotions, and bonus discounts
      have a fix quantity of 1.



---

### type
- type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the type of the discount.


---

## Method Details

### getItemPromotionTiers()
- getItemPromotionTiers(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the tier index by quantity Id of Product promotion. ProductLineItems may have more than one quantity, but
      not all items of that SKU may have received the same tier of promotion. Each quantity of the ProductLineItem is
      indexed from 1 to n, where n is the quantity of the ProductLineItem, and this method returns a mapping from that
      quantity index to the index of tier of the promotion that item received. For more information about tier indexes,
      see [getPromotionTier()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotiontier)  method.


    **Returns:**
    - Map of Tier index by quantity Id or `empty map`

    **See Also:**
    - [getPromotionTier()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md#getpromotiontier)


---

### getPromotion()
- getPromotion(): [Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)
  - : Returns the promotion this discount is based on.

    **Returns:**
    - Promotion related to this discount


---

### getPromotionTier()
- getPromotionTier(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the tier index for promotion at order level or bonus product.
      Promotion tiers are always evaluated in the order of the highest threshold (e.g. quantity, or amount)
      to the lowest threshold. The tier that is evaluated first (i.e. the highest quantity or amount) is indexed as 0,
      the next tier 1, etc. The lowest tier will have index n - 1, where n is the total number of tiers.


    **Returns:**
    - Tier index or `null`


---

### getQuantity()
- getQuantity(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the quantity of the discount. This quantity specifies how often
      this discount applies to its target object. For example, a 10% off
      discount with quantity 2 associated to a product line item with
      quantity 3 is applied to two items of the product line item. 
      
      Discounts of order and shipping promotions, and bonus discounts
      have a fix quantity of 1.


    **Returns:**
    - Discount quantity


---

### getType()
- getType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of the discount.

    **Returns:**
    - Discount type


---


