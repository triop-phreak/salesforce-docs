---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c91ca4578a190ac717a6e6bca53ec19bfae3ca87cbff8ca87baa1050217c9d9
title: Class Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.campaign.Promotion.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33ba3bce5540fa392b346b7f6a1ae4822ce1b4cb4ee0a5dbe9fe7457392f7a9b
products:
  - B2C Commerce
---

# Class Promotion

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.campaign.Promotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md)

This class represents a promotion in Commerce Cloud Digital. Examples of
promotions include:


- "Get 20% off your order"
- "$15 off a given product"
- "free shipping for all orders over $50"
- Get a bonus product with purchase of another product


The Promotion class provides access to the basic attributes of the promotion
such as name, callout message, and description, but the details of the
promotion rules are not available in the API due to their complexity.


Commerce Cloud Digital allows merchants to create a single logical "promotion
rule" (e.g. "Get 20% off your order") and then assign it to one or more
"containers" where the supported container types are campaigns or AB-tests. A
Promotion represents a specific instance of a promotion rule assigned to a
container. Promotion rules themselves that are not assigned to any container
are inaccessible through the API. Each instance (i.e. assignment) can have
separate "qualifiers". Qualifiers are the customer groups, source code
groups, or coupons that trigger a given promotion for a customer.



## Constant Summary

| Constant | Description |
| --- | --- |
| [EXCLUSIVITY_CLASS](#exclusivity_class): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CLASS" | Constant representing promotion exclusivity of type _class_. |
| [EXCLUSIVITY_GLOBAL](#exclusivity_global): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GLOBAL" | Constant representing promotion exclusivity of type _global_. |
| [EXCLUSIVITY_NO](#exclusivity_no): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO" | Constant representing promotion exclusivity of type _no_. |
| [PROMOTION_CLASS_ORDER](#promotion_class_order): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER" | Constant representing promotion class of type _order_. |
| [PROMOTION_CLASS_PRODUCT](#promotion_class_product): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PRODUCT" | Constant representing promotion class of type _product_. |
| [PROMOTION_CLASS_SHIPPING](#promotion_class_shipping): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPING" | Constant representing promotion class of type _shipping_. |
| [QUALIFIER_MATCH_MODE_ALL](#qualifier_match_mode_all): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "all" | Constant indicating that that all qualifier conditions must be met in  order for this promotion to apply for a given customer. |
| [QUALIFIER_MATCH_MODE_ANY](#qualifier_match_mode_any): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "any" | Constant indicating that that at least one qualifier condition must be  met in order for this promotion to apply for a given customer. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the unique ID of the promotion. |
| [active](#active): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns 'true' if promotion is active, otherwise 'false'. |
| ~~[basedOnCoupon](#basedoncoupon): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~ `(read-only)` | Returns 'true' if the promotion is triggered by a coupon,  false otherwise. |
| [basedOnCoupons](#basedoncoupons): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns 'true' if the promotion is triggered by coupons,  false otherwise. |
| [basedOnCustomerGroups](#basedoncustomergroups): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns 'true' if the promotion is triggered by customer groups,  false otherwise. |
| [basedOnSourceCodes](#basedonsourcecodes): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns 'true' if the promotion is triggered by source codes,  false otherwise. |
| [calloutMsg](#calloutmsg): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)` | Returns the callout message of the promotion. |
| [campaign](#campaign): [Campaign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Campaign.md) `(read-only)` | Returns the campaign this particular instance of the promotion is defined  in. |
| [combinablePromotions](#combinablepromotions): [String\[\]](TopLevel.String.md) `(read-only)` | Returns the promotion's combinable promotions. |
| ~~[conditionalDescription](#conditionaldescription): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)~~ `(read-only)` | Returns a description of the condition that must be met for this  promotion to be applicable. |
| [coupons](#coupons): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the coupons directly assigned to the promotion or assigned to the campaign of the promotion. |
| [custom](#custom): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)` | Returns the custom attributes for this extensible object. |
| [customerGroups](#customergroups): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the customer groups directly assigned to the promotion or assigned to the campaign of the promotion. |
| ~~[description](#description): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)~~ `(read-only)` | Returns the description of the promotion. |
| [details](#details): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)` | Returns the detailed description of the promotion. |
| [enabled](#enabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if promotion is enabled, otherwise false. |
| [endDate](#enddate): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the effective end date of this instance of the promotion. |
| [exclusivity](#exclusivity): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the promotion's exclusivity specifying how the promotion can be  combined with other promotions. |
| [image](#image): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)` | Returns the reference to the promotion image. |
| [lastModified](#lastmodified): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the date that this object was last modified. |
| [mutuallyExclusivePromotions](#mutuallyexclusivepromotions): [String\[\]](TopLevel.String.md) `(read-only)` | Returns the promotion's mutually exclusive Promotions. |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the name of the promotion. |
| [promotionClass](#promotionclass): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the promotion class indicating the general type of the promotion. |
| [qualifierMatchMode](#qualifiermatchmode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the qualifier matching mode specified by this promotion. |
| [rank](#rank): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the promotion's rank. |
| [refinable](#refinable): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if promotion is refinable, otherwise false. |
| [sourceCodeGroups](#sourcecodegroups): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the source code groups directly assigned to the promotion or assigned to the campaign of the promotion. |
| [startDate](#startdate): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the effective start date of this instance of the promotion. |
| [tags](#tags): [String\[\]](TopLevel.String.md) `(read-only)` | Returns the promotion's tags. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getCalloutMsg](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcalloutmsg)() | Returns the callout message of the promotion. |
| [getCampaign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcampaign)() | Returns the campaign this particular instance of the promotion is defined  in. |
| [getCombinablePromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcombinablepromotions)() | Returns the promotion's combinable promotions. |
| ~~[getConditionalDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getconditionaldescription)()~~ | Returns a description of the condition that must be met for this  promotion to be applicable. |
| [getCoupons](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcoupons)() | Returns the coupons directly assigned to the promotion or assigned to the campaign of the promotion. |
| [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcustom)() | Returns the custom attributes for this extensible object. |
| [getCustomerGroups](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcustomergroups)() | Returns the customer groups directly assigned to the promotion or assigned to the campaign of the promotion. |
| ~~[getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getdescription)()~~ | Returns the description of the promotion. |
| [getDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getdetails)() | Returns the detailed description of the promotion. |
| [getEndDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getenddate)() | Returns the effective end date of this instance of the promotion. |
| [getExclusivity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getexclusivity)() | Returns the promotion's exclusivity specifying how the promotion can be  combined with other promotions. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getid)() | Returns the unique ID of the promotion. |
| [getImage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getimage)() | Returns the reference to the promotion image. |
| [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getlastmodified)() | Returns the date that this object was last modified. |
| [getMutuallyExclusivePromotions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getmutuallyexclusivepromotions)() | Returns the promotion's mutually exclusive Promotions. |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getname)() | Returns the name of the promotion. |
| [getPromotionClass](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getpromotionclass)() | Returns the promotion class indicating the general type of the promotion. |
| [getPromotionalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getpromotionalpriceproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)) | Returns the promotional price for the specified product. |
| [getPromotionalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getpromotionalpriceproduct-productoptionmodel)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md), [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)) | This method follows the same logic as  [getPromotionalPrice(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getpromotionalpriceproduct) but prices are calculated based  on the option values selected in the specified option model. |
| [getQualifierMatchMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getqualifiermatchmode)() | Returns the qualifier matching mode specified by this promotion. |
| [getRank](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getrank)() | Returns the promotion's rank. |
| [getSourceCodeGroups](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getsourcecodegroups)() | Returns the source code groups directly assigned to the promotion or assigned to the campaign of the promotion. |
| [getStartDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getstartdate)() | Returns the effective start date of this instance of the promotion. |
| [getTags](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#gettags)() | Returns the promotion's tags. |
| [isActive](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isactive)() | Returns 'true' if promotion is active, otherwise 'false'. |
| ~~[isBasedOnCoupon](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncoupon)()~~ | Returns 'true' if the promotion is triggered by a coupon,  false otherwise. |
| [isBasedOnCoupons](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncoupons)() | Returns 'true' if the promotion is triggered by coupons,  false otherwise. |
| [isBasedOnCustomerGroups](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncustomergroups)() | Returns 'true' if the promotion is triggered by customer groups,  false otherwise. |
| [isBasedOnSourceCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedonsourcecodes)() | Returns 'true' if the promotion is triggered by source codes,  false otherwise. |
| [isEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isenabled)() | Returns true if promotion is enabled, otherwise false. |
| [isRefinable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isrefinable)() | Returns true if promotion is refinable, otherwise false. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### EXCLUSIVITY_CLASS

- EXCLUSIVITY_CLASS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CLASS"
  - : Constant representing promotion exclusivity of type _class_.


---

### EXCLUSIVITY_GLOBAL

- EXCLUSIVITY_GLOBAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GLOBAL"
  - : Constant representing promotion exclusivity of type _global_.


---

### EXCLUSIVITY_NO

- EXCLUSIVITY_NO: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO"
  - : Constant representing promotion exclusivity of type _no_.


---

### PROMOTION_CLASS_ORDER

- PROMOTION_CLASS_ORDER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER"
  - : Constant representing promotion class of type _order_.


---

### PROMOTION_CLASS_PRODUCT

- PROMOTION_CLASS_PRODUCT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PRODUCT"
  - : Constant representing promotion class of type _product_.


---

### PROMOTION_CLASS_SHIPPING

- PROMOTION_CLASS_SHIPPING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPING"
  - : Constant representing promotion class of type _shipping_.


---

### QUALIFIER_MATCH_MODE_ALL

- QUALIFIER_MATCH_MODE_ALL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "all"
  - : Constant indicating that that all qualifier conditions must be met in
      order for this promotion to apply for a given customer.



---

### QUALIFIER_MATCH_MODE_ANY

- QUALIFIER_MATCH_MODE_ANY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "any"
  - : Constant indicating that that at least one qualifier condition must be
      met in order for this promotion to apply for a given customer.



---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the unique ID of the promotion.


---

### active
- active: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns 'true' if promotion is active, otherwise 'false'. 
      
      A promotion is active if its campaign is active, and the promotion
      is enabled, and it is scheduled for _now_.



---

### basedOnCoupon
- ~~basedOnCoupon: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~ `(read-only)`
  - : Returns 'true' if the promotion is triggered by a coupon,
      false otherwise.


    **Deprecated:**
**warning:** Use [isBasedOnCoupons()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncoupons)

---

### basedOnCoupons
- basedOnCoupons: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns 'true' if the promotion is triggered by coupons,
      false otherwise.



---

### basedOnCustomerGroups
- basedOnCustomerGroups: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns 'true' if the promotion is triggered by customer groups,
      false otherwise.



---

### basedOnSourceCodes
- basedOnSourceCodes: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns 'true' if the promotion is triggered by source codes,
      false otherwise.



---

### calloutMsg
- calloutMsg: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)`
  - : Returns the callout message of the promotion.


---

### campaign
- campaign: [Campaign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Campaign.md) `(read-only)`
  - : Returns the campaign this particular instance of the promotion is defined
      in.
      
      
      Note: If this promotion is defined as part of an AB-test, then a Campaign
      object will be returned, but it is a mock implementation, and not a true
      Campaign. This behavior is required for backwards compatibility and
      should not be relied upon as it may change in future releases.



---

### combinablePromotions
- combinablePromotions: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns the promotion's combinable promotions. Combinable promotions is a set of promotions or groups this
      promotion can be combined with.



---

### conditionalDescription
- ~~conditionalDescription: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)~~ `(read-only)`
  - : Returns a description of the condition that must be met for this
      promotion to be applicable.
      
      
      The method and the related attribute have been deprecated. Use the
      [getDetails()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getdetails) method instead.


    **Deprecated:**
**warning:** Use [getDetails()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getdetails)

---

### coupons
- coupons: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the coupons directly assigned to the promotion or assigned to the campaign of the promotion. 
      
      If the promotion is not based on coupons (see [isBasedOnCoupons()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncoupons)), or no coupons is assigned to the
      promotion or its campaign, an empty collection is returned.



---

### custom
- custom: [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)`
  - : Returns the custom attributes for this extensible object.


---

### customerGroups
- customerGroups: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the customer groups directly assigned to the promotion or assigned to the campaign of the promotion. 
      
      If the promotion is not based on customer groups (see [isBasedOnCustomerGroups()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncustomergroups)), or no customer group is assigned to the
      promotion or its campaign, an empty collection is returned.



---

### description
- ~~description: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)~~ `(read-only)`
  - : Returns the description of the promotion.
      
      
      Method is deprecated and returns the same value as [getCalloutMsg()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcalloutmsg).


    **Deprecated:**
**warning:** Use [getCalloutMsg()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcalloutmsg)

---

### details
- details: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)`
  - : Returns the detailed description of the promotion.


---

### enabled
- enabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if promotion is enabled, otherwise false.


---

### endDate
- endDate: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the effective end date of this instance of the promotion. If no
      explicit end date is defined for the promotion, the end date of the
      containing Campaign or AB-test is returned.



---

### exclusivity
- exclusivity: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the promotion's exclusivity specifying how the promotion can be
      combined with other promotions.
      Possible values are [EXCLUSIVITY_NO](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#exclusivity_no), [EXCLUSIVITY_CLASS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#exclusivity_class)
      and [EXCLUSIVITY_GLOBAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#exclusivity_global).



---

### image
- image: [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)`
  - : Returns the reference to the promotion image.


---

### lastModified
- lastModified: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the date that this object was last modified.


---

### mutuallyExclusivePromotions
- mutuallyExclusivePromotions: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns the promotion's mutually exclusive Promotions. Mutually exclusive Promotions is a set of promotions or
      groups this promotion cannot be combined with.



---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of the promotion.


---

### promotionClass
- promotionClass: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the promotion class indicating the general type of the promotion.
      Possible values are [PROMOTION_CLASS_PRODUCT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#promotion_class_product),
      [PROMOTION_CLASS_ORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#promotion_class_order), and [PROMOTION_CLASS_SHIPPING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#promotion_class_shipping).



---

### qualifierMatchMode
- qualifierMatchMode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the qualifier matching mode specified by this promotion. A
      promotion may have up to 3 qualifier conditions based on whether it is
      customer-group based, coupon based, and/or source-code based. A promotion
      may require for example that a customer belong to a certain customer
      group and also have a certain coupon in the cart in order for the
      promotion to apply. This method returns QUALIFIER\_MATCH\_MODE\_ALL if it is
      necessary that all the qualifier conditions are satisfied in order for
      this promotion to apply for a given customer. Otherwise, this method
      returns QUALIFIER\_MATCH\_MODE\_ANY indicating that at least of the
      qualifier conditions must be satisfied.
      
      
      Note: currently QUALIFIER\_MATCH\_MODE\_ALL is only supported for promotions
      assigned to campaigns, and not those assigned to AB-tests.



---

### rank
- rank: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the promotion's rank. Rank is a numeric attribute that you can specify.
      Promotions with a defined rank are calculated before promotions without a defined rank.
      If two promotions have a rank, the one with the lowest rank is calculated first.
      For example, a promotion with rank 10 is calculated before one with rank 30.



---

### refinable
- refinable: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if promotion is refinable, otherwise false.


---

### sourceCodeGroups
- sourceCodeGroups: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the source code groups directly assigned to the promotion or assigned to the campaign of the promotion. 
      
      If the promotion is not based on source code groups (see [isBasedOnSourceCodes()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedonsourcecodes)), or no source code group is assigned to the
      promotion or its campaign, an empty collection is returned.



---

### startDate
- startDate: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the effective start date of this instance of the promotion. If no
      explicit start date is defined for this instance, the start date of the
      containing Campaign or AB-test is returned.



---

### tags
- tags: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns the promotion's tags. Tags are a way of categorizing and organizing promotions. A promotion can have many
      tags. Tags will be returned in alphabetical order.



---

## Method Details

### getCalloutMsg()
- getCalloutMsg(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)
  - : Returns the callout message of the promotion.

    **Returns:**
    - Callout message of the promotion.


---

### getCampaign()
- getCampaign(): [Campaign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Campaign.md)
  - : Returns the campaign this particular instance of the promotion is defined
      in.
      
      
      Note: If this promotion is defined as part of an AB-test, then a Campaign
      object will be returned, but it is a mock implementation, and not a true
      Campaign. This behavior is required for backwards compatibility and
      should not be relied upon as it may change in future releases.


    **Returns:**
    - Campaign of the promotion.


---

### getCombinablePromotions()
- getCombinablePromotions(): [String\[\]](TopLevel.String.md)
  - : Returns the promotion's combinable promotions. Combinable promotions is a set of promotions or groups this
      promotion can be combined with.


    **Returns:**
    - The promotion's set of combinable promotions.


---

### getConditionalDescription()
- ~~getConditionalDescription(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)~~
  - : Returns a description of the condition that must be met for this
      promotion to be applicable.
      
      
      The method and the related attribute have been deprecated. Use the
      [getDetails()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getdetails) method instead.


    **Returns:**
    - Condition promotion description.

    **Deprecated:**
**warning:** Use [getDetails()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getdetails)

---

### getCoupons()
- getCoupons(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the coupons directly assigned to the promotion or assigned to the campaign of the promotion. 
      
      If the promotion is not based on coupons (see [isBasedOnCoupons()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncoupons)), or no coupons is assigned to the
      promotion or its campaign, an empty collection is returned.


    **Returns:**
    - Coupons assigned to promotion in no particular order.


---

### getCustom()
- getCustom(): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md)
  - : Returns the custom attributes for this extensible object.


---

### getCustomerGroups()
- getCustomerGroups(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the customer groups directly assigned to the promotion or assigned to the campaign of the promotion. 
      
      If the promotion is not based on customer groups (see [isBasedOnCustomerGroups()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncustomergroups)), or no customer group is assigned to the
      promotion or its campaign, an empty collection is returned.


    **Returns:**
    - Customer groups assigned to promotion in no particular order.


---

### getDescription()
- ~~getDescription(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)~~
  - : Returns the description of the promotion.
      
      
      Method is deprecated and returns the same value as [getCalloutMsg()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcalloutmsg).


    **Returns:**
    - Description of the promotion.

    **Deprecated:**
**warning:** Use [getCalloutMsg()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getcalloutmsg)

---

### getDetails()
- getDetails(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)
  - : Returns the detailed description of the promotion.

    **Returns:**
    - Detailed promotion description.


---

### getEndDate()
- getEndDate(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the effective end date of this instance of the promotion. If no
      explicit end date is defined for the promotion, the end date of the
      containing Campaign or AB-test is returned.


    **Returns:**
    - End date of the promotion, or null if no end date is defined.


---

### getExclusivity()
- getExclusivity(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the promotion's exclusivity specifying how the promotion can be
      combined with other promotions.
      Possible values are [EXCLUSIVITY_NO](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#exclusivity_no), [EXCLUSIVITY_CLASS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#exclusivity_class)
      and [EXCLUSIVITY_GLOBAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#exclusivity_global).


    **Returns:**
    - Promotion exclusivity


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the unique ID of the promotion.

    **Returns:**
    - ID of the promotion.


---

### getImage()
- getImage(): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
  - : Returns the reference to the promotion image.

    **Returns:**
    - Image of the promotion.


---

### getLastModified()
- getLastModified(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the date that this object was last modified.

    **Returns:**
    - the date that this object was last modified.


---

### getMutuallyExclusivePromotions()
- getMutuallyExclusivePromotions(): [String\[\]](TopLevel.String.md)
  - : Returns the promotion's mutually exclusive Promotions. Mutually exclusive Promotions is a set of promotions or
      groups this promotion cannot be combined with.


    **Returns:**
    - The promotion's set of mutually exclusive Promotions.


---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the promotion.

    **Returns:**
    - Name of the promotion.


---

### getPromotionClass()
- getPromotionClass(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the promotion class indicating the general type of the promotion.
      Possible values are [PROMOTION_CLASS_PRODUCT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#promotion_class_product),
      [PROMOTION_CLASS_ORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#promotion_class_order), and [PROMOTION_CLASS_SHIPPING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#promotion_class_shipping).


    **Returns:**
    - Promotion class or null if the promotion rule has not been
              configured.



---

### getPromotionalPrice(Product)
- getPromotionalPrice(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the promotional price for the specified product. The promotional
      price is only returned if the following conditions are met:
      
      
      - this promotion is a product promotion without purchase conditions,  i.e. is of type 'Without qualifying products'.
      - this promotion's discount is Discount.TYPE\_AMOUNT,  Discount.TYPE\_PERCENTAGE, Discount.TYPE\_FIXED\_PRICE, or  Discount.TYPE\_PRICEBOOK\_PRICE.
      - specified product is one of the discounted products of the  promotion.
      - the product has a valid sales price for quantity 1.0.
      
      
      In all other cases, the method will return Money.NOT\_AVAILABLE. It is
      not required that this promotion be an active customer
      promotion.
      
      NOTE: the method might be extended in the future to support more
      promotion types.
      
      To calculate the promotional price, the method uses the current sales
      price of the product for quantity 1.0, and applies the discount
      associated with the promotion to this price. For example, if the product
      price is $14.99, and the promotion discount is 10%, the method will
      return $13.49. If the discount is $2 off, the method will return $12.99.
      If the discount is $10.00 fixed price, the method will return $10.00.


    **Parameters:**
    - product - the product to calculate the discount for

    **Returns:**
    - the price of the passed product after promotional discount is
              applied, or Money.NOT\_AVAILABLE if any of the restrictions on
              product or promotion are not met.



---

### getPromotionalPrice(Product, ProductOptionModel)
- getPromotionalPrice(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md), optionModel: [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : This method follows the same logic as
      [getPromotionalPrice(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#getpromotionalpriceproduct) but prices are calculated based
      on the option values selected in the specified option model.


    **Parameters:**
    - product - the product to calculate the discount for
    - optionModel - the option model to use when calculating

    **Returns:**
    - the price of the passed product after promotional discount is
              applied, or Money.NOT\_AVAILABLE if any of the restrictions on
              product or promotion are not met.



---

### getQualifierMatchMode()
- getQualifierMatchMode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the qualifier matching mode specified by this promotion. A
      promotion may have up to 3 qualifier conditions based on whether it is
      customer-group based, coupon based, and/or source-code based. A promotion
      may require for example that a customer belong to a certain customer
      group and also have a certain coupon in the cart in order for the
      promotion to apply. This method returns QUALIFIER\_MATCH\_MODE\_ALL if it is
      necessary that all the qualifier conditions are satisfied in order for
      this promotion to apply for a given customer. Otherwise, this method
      returns QUALIFIER\_MATCH\_MODE\_ANY indicating that at least of the
      qualifier conditions must be satisfied.
      
      
      Note: currently QUALIFIER\_MATCH\_MODE\_ALL is only supported for promotions
      assigned to campaigns, and not those assigned to AB-tests.


    **Returns:**
    - the qualifier matching mode specified by this promotion, either
              QUALIFIER\_MATCH\_MODE\_ALL or QUALIFIER\_MATCH\_MODE\_ANY.



---

### getRank()
- getRank(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the promotion's rank. Rank is a numeric attribute that you can specify.
      Promotions with a defined rank are calculated before promotions without a defined rank.
      If two promotions have a rank, the one with the lowest rank is calculated first.
      For example, a promotion with rank 10 is calculated before one with rank 30.


    **Returns:**
    - The promotion's rank.


---

### getSourceCodeGroups()
- getSourceCodeGroups(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the source code groups directly assigned to the promotion or assigned to the campaign of the promotion. 
      
      If the promotion is not based on source code groups (see [isBasedOnSourceCodes()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedonsourcecodes)), or no source code group is assigned to the
      promotion or its campaign, an empty collection is returned.


    **Returns:**
    - Source code groups assigned to promotion in no particular order.


---

### getStartDate()
- getStartDate(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the effective start date of this instance of the promotion. If no
      explicit start date is defined for this instance, the start date of the
      containing Campaign or AB-test is returned.


    **Returns:**
    - Start date of the promotion, or null if no start date is defined.


---

### getTags()
- getTags(): [String\[\]](TopLevel.String.md)
  - : Returns the promotion's tags. Tags are a way of categorizing and organizing promotions. A promotion can have many
      tags. Tags will be returned in alphabetical order.


    **Returns:**
    - The promotion's set of tags.


---

### isActive()
- isActive(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns 'true' if promotion is active, otherwise 'false'. 
      
      A promotion is active if its campaign is active, and the promotion
      is enabled, and it is scheduled for _now_.


    **Returns:**
    - true if promotion is active, otherwise false.


---

### isBasedOnCoupon()
- ~~isBasedOnCoupon(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Returns 'true' if the promotion is triggered by a coupon,
      false otherwise.


    **Returns:**
    - true if promotion is triggered by coupon, otherwise false.

    **Deprecated:**
**warning:** Use [isBasedOnCoupons()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Promotion.md#isbasedoncoupons)

---

### isBasedOnCoupons()
- isBasedOnCoupons(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns 'true' if the promotion is triggered by coupons,
      false otherwise.


    **Returns:**
    - true if promotion is triggered by coupons, otherwise false.


---

### isBasedOnCustomerGroups()
- isBasedOnCustomerGroups(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns 'true' if the promotion is triggered by customer groups,
      false otherwise.


    **Returns:**
    - true if promotion is triggered by customer groups, otherwise false.


---

### isBasedOnSourceCodes()
- isBasedOnSourceCodes(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns 'true' if the promotion is triggered by source codes,
      false otherwise.


    **Returns:**
    - true if promotion is triggered by source codes, otherwise false.


---

### isEnabled()
- isEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if promotion is enabled, otherwise false.

    **Returns:**
    - true if promotion is enabled, otherwise false.


---

### isRefinable()
- isRefinable(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if promotion is refinable, otherwise false.

    **Returns:**
    - true if promotion is refinable, otherwise false.


---


