---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6043f01e92c183d92a054b9d2fca62157aa5547b35379df4abba454781d7cc96
title: Class ApproachingDiscount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.ApproachingDiscount.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.ApproachingDiscount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e689da05b81222f50d873387785ca53d183ccead663327d9e8d9ff504dac526
products:
  - B2C Commerce
---

# Class ApproachingDiscount

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.campaign.ApproachingDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.ApproachingDiscount.md)

Transient class representing a discount that a [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)
"almost" qualifies for based on the amount of merchandise in it. Storefronts
can display information about approaching discounts to customers in order to
entice them to buy more merchandise.


Approaching discounts are calculated on the basis of a
[DiscountPlan](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.DiscountPlan.md) instead of a LineItemCtnr itself. When one
of [PromotionMgr.getDiscounts(LineItemCtnr)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getdiscountslineitemctnr) or
[PromotionMgr.getDiscounts(LineItemCtnr, PromotionPlan)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PromotionMgr.md#getdiscountslineitemctnr-promotionplan) is
called, the promotions engine calculates the discounts the LineItemCtnr
receives based on the promotions in context, and also tries to determine the
discounts the LineItemCtnr would receive if additional merchandise were
added. DiscountPlan provides different methods to retrieve this approaching
discount info. Merchants can use these fine-grained methods to display
information about approaching order discounts on the cart page, and
approaching shipping discounts on the shipping method page during checkout,
for example.


The merchant may include or exclude individual promotions from being included
in this list, and define distance thresholds when configuring their
promotions.



## Property Summary

| Property | Description |
| --- | --- |
| [conditionThreshold](#conditionthreshold): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | The amount of merchandise required in the cart in order to receive the  discount. |
| [discount](#discount): [Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md) `(read-only)` | The discount that the customer will receive if he adds more merchandise  to the cart. |
| [distanceFromConditionThreshold](#distancefromconditionthreshold): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Convenience method that returns  `getConditionThreshold().subtract(getMerchandiseValue())` |
| [merchandiseTotal](#merchandisetotal): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | The amount of merchandise in the cart contributing towards the condition  threshold. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getConditionThreshold](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.ApproachingDiscount.md#getconditionthreshold)() | The amount of merchandise required in the cart in order to receive the  discount. |
| [getDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.ApproachingDiscount.md#getdiscount)() | The discount that the customer will receive if he adds more merchandise  to the cart. |
| [getDistanceFromConditionThreshold](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.ApproachingDiscount.md#getdistancefromconditionthreshold)() | Convenience method that returns  `getConditionThreshold().subtract(getMerchandiseValue())` |
| [getMerchandiseTotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.ApproachingDiscount.md#getmerchandisetotal)() | The amount of merchandise in the cart contributing towards the condition  threshold. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### conditionThreshold
- conditionThreshold: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : The amount of merchandise required in the cart in order to receive the
      discount. For an order promotion "Get 15% off orders of $100 or more",
      the condition threshold is $100.00.



---

### discount
- discount: [Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md) `(read-only)`
  - : The discount that the customer will receive if he adds more merchandise
      to the cart. For an order promotion "Get 15% off orders of $100 or more",
      the discount is a PercentageDiscount object.



---

### distanceFromConditionThreshold
- distanceFromConditionThreshold: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Convenience method that returns
      `getConditionThreshold().subtract(getMerchandiseValue())`



---

### merchandiseTotal
- merchandiseTotal: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : The amount of merchandise in the cart contributing towards the condition
      threshold. This will always be less than the condition threshold.



---

## Method Details

### getConditionThreshold()
- getConditionThreshold(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : The amount of merchandise required in the cart in order to receive the
      discount. For an order promotion "Get 15% off orders of $100 or more",
      the condition threshold is $100.00.


    **Returns:**
    - The amount of merchandise required in the cart in order to
              receive the discount.



---

### getDiscount()
- getDiscount(): [Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md)
  - : The discount that the customer will receive if he adds more merchandise
      to the cart. For an order promotion "Get 15% off orders of $100 or more",
      the discount is a PercentageDiscount object.


    **Returns:**
    - The discount that the customer will receive if he adds more
              merchandise to the cart.



---

### getDistanceFromConditionThreshold()
- getDistanceFromConditionThreshold(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Convenience method that returns
      `getConditionThreshold().subtract(getMerchandiseValue())`


    **Returns:**
    - The amount of money needed to add to the order or shipment in
              order to receive the discount.



---

### getMerchandiseTotal()
- getMerchandiseTotal(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : The amount of merchandise in the cart contributing towards the condition
      threshold. This will always be less than the condition threshold.


    **Returns:**
    - The amount of merchandise in the cart contributing towards the
              condition threshold.



---


