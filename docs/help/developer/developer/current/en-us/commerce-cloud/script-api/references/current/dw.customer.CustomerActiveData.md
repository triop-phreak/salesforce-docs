---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41cb9d6a6268eff852e02977b082399223396ab113d2c516f56252b07c8f434a
title: Class CustomerActiveData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.CustomerActiveData.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77d56350017a345f11af1a959dbc0579233e54691f1e6002ad2b4be6b4f5374d
products:
  - B2C Commerce
---

# Class CustomerActiveData

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.object.ActiveData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ActiveData.md)
        - [dw.customer.CustomerActiveData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md)

Represents the active data for a [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) in Commerce Cloud Digital.


**Note:** this class allows access to sensitive personal and private information.
Pay attention to appropriate legal and regulatory requirements when developing.



## Property Summary

| Property | Description |
| --- | --- |
| [avgOrderValue](#avgordervalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average order value of the customer, or `null`  if none has been set or the value is no longer valid. |
| [discountValueWithCoupon](#discountvaluewithcoupon): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the discount value resulting from coupons, that has been applied  to orders of the customer, or `null` if none has been set or  the value is no longer valid. |
| [discountValueWithoutCoupon](#discountvaluewithoutcoupon): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the discount value resulting from promotions other than coupons,  that has been applied to orders of the customer, or `null`  if none has been set or the value is no longer valid. |
| [giftOrders](#giftorders): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of orders for the Customer that contained at least  one product unit marked as a gift, or `null` if none has been  set or the value is no longer valid. |
| [giftUnits](#giftunits): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of product units in orders for the customer  that were marked as a gift, or `null` if none has been set  or the value is no longer valid. |
| [lastOrderDate](#lastorderdate): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the date of the last order for the customer, or `null`  if there are no orders for the customer. |
| [orderValue](#ordervalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the lifetime order value of the customer, or `null`  if none has been set or the value is no longer valid. |
| [orderValueMonth](#ordervaluemonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the order value of the customer, over the most recent 30 days,  or `null` if none has been set or the value is no longer valid. |
| [orders](#orders): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the orders of the customer, or `null` if none  has been set or the value is no longer valid. |
| [productMastersOrdered](#productmastersordered): [String\[\]](TopLevel.String.md) `(read-only)` | Returns an array containing the master product SKUs of variation products  in orders for the customer, or an empty collection if no SKUs have been  set or the collection of SKUs is no longer valid. |
| [productsAbandonedMonth](#productsabandonedmonth): [String\[\]](TopLevel.String.md) `(read-only)` | Returns an array containing the SKUs of products in baskets abandoned  by the customer in the last 30 days, or an empty collection if no SKUs  have been set or the collection is no longer valid. |
| [productsOrdered](#productsordered): [String\[\]](TopLevel.String.md) `(read-only)` | Returns an array containing the SKUs of products in orders  for the customer, or an empty collection if no SKUs have been set or the  collection of SKUs is no longer valid. |
| [productsViewedMonth](#productsviewedmonth): [String\[\]](TopLevel.String.md) `(read-only)` | Returns an array containing the SKUs of products viewed by the  customer in the last 30 days, or an empty collection if no SKUs have been  set or the collection is no longer valid. |
| [returnValue](#returnvalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the returned revenue of the customer, or `null`  if none has been set or the value is no longer valid. |
| [returns](#returns): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of returns of the customer, or `null`  if none has been set or the value is no longer valid. |
| [sourceCodeOrders](#sourcecodeorders): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of orders for the customer where a source code was  in effect, or `null` if none has been set or the value  is no longer valid. |
| [topCategoriesOrdered](#topcategoriesordered): [String\[\]](TopLevel.String.md) `(read-only)` | Returns an array containing the IDs of up to the top 20 categories for  customer orders, or an empty list if no categories have been set or the  list of categories is no longer valid. |
| [visitsMonth](#visitsmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the visits of the customer, over the most recent 30 days,  or `null` if none has been set or the value  is no longer valid. |
| [visitsWeek](#visitsweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the visits of the customer, over the most recent 7 days,  or `null` if none has been set or the value  is no longer valid. |
| [visitsYear](#visitsyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the visits of the customer, over the most recent 365 days,  or `null` if none has been set or the value  is no longer valid. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAvgOrderValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getavgordervalue)() | Returns the average order value of the customer, or `null`  if none has been set or the value is no longer valid. |
| [getDiscountValueWithCoupon](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getdiscountvaluewithcoupon)() | Returns the discount value resulting from coupons, that has been applied  to orders of the customer, or `null` if none has been set or  the value is no longer valid. |
| [getDiscountValueWithoutCoupon](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getdiscountvaluewithoutcoupon)() | Returns the discount value resulting from promotions other than coupons,  that has been applied to orders of the customer, or `null`  if none has been set or the value is no longer valid. |
| [getGiftOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getgiftorders)() | Returns the number of orders for the Customer that contained at least  one product unit marked as a gift, or `null` if none has been  set or the value is no longer valid. |
| [getGiftUnits](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getgiftunits)() | Returns the number of product units in orders for the customer  that were marked as a gift, or `null` if none has been set  or the value is no longer valid. |
| [getLastOrderDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getlastorderdate)() | Returns the date of the last order for the customer, or `null`  if there are no orders for the customer. |
| [getOrderValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getordervalue)() | Returns the lifetime order value of the customer, or `null`  if none has been set or the value is no longer valid. |
| [getOrderValueMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getordervaluemonth)() | Returns the order value of the customer, over the most recent 30 days,  or `null` if none has been set or the value is no longer valid. |
| [getOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getorders)() | Returns the orders of the customer, or `null` if none  has been set or the value is no longer valid. |
| [getProductMastersOrdered](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getproductmastersordered)() | Returns an array containing the master product SKUs of variation products  in orders for the customer, or an empty collection if no SKUs have been  set or the collection of SKUs is no longer valid. |
| [getProductsAbandonedMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getproductsabandonedmonth)() | Returns an array containing the SKUs of products in baskets abandoned  by the customer in the last 30 days, or an empty collection if no SKUs  have been set or the collection is no longer valid. |
| [getProductsOrdered](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getproductsordered)() | Returns an array containing the SKUs of products in orders  for the customer, or an empty collection if no SKUs have been set or the  collection of SKUs is no longer valid. |
| [getProductsViewedMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getproductsviewedmonth)() | Returns an array containing the SKUs of products viewed by the  customer in the last 30 days, or an empty collection if no SKUs have been  set or the collection is no longer valid. |
| [getReturnValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getreturnvalue)() | Returns the returned revenue of the customer, or `null`  if none has been set or the value is no longer valid. |
| [getReturns](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getreturns)() | Returns the number of returns of the customer, or `null`  if none has been set or the value is no longer valid. |
| [getSourceCodeOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getsourcecodeorders)() | Returns the number of orders for the customer where a source code was  in effect, or `null` if none has been set or the value  is no longer valid. |
| [getTopCategoriesOrdered](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#gettopcategoriesordered)() | Returns an array containing the IDs of up to the top 20 categories for  customer orders, or an empty list if no categories have been set or the  list of categories is no longer valid. |
| [getVisitsMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getvisitsmonth)() | Returns the visits of the customer, over the most recent 30 days,  or `null` if none has been set or the value  is no longer valid. |
| [getVisitsWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getvisitsweek)() | Returns the visits of the customer, over the most recent 7 days,  or `null` if none has been set or the value  is no longer valid. |
| [getVisitsYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerActiveData.md#getvisitsyear)() | Returns the visits of the customer, over the most recent 365 days,  or `null` if none has been set or the value  is no longer valid. |

### Methods inherited from class ActiveData

[getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ActiveData.md#getcustom), [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ActiveData.md#isempty)
### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### avgOrderValue
- avgOrderValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average order value of the customer, or `null`
      if none has been set or the value is no longer valid.



---

### discountValueWithCoupon
- discountValueWithCoupon: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the discount value resulting from coupons, that has been applied
      to orders of the customer, or `null` if none has been set or
      the value is no longer valid.



---

### discountValueWithoutCoupon
- discountValueWithoutCoupon: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the discount value resulting from promotions other than coupons,
      that has been applied to orders of the customer, or `null`
      if none has been set or the value is no longer valid.



---

### giftOrders
- giftOrders: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of orders for the Customer that contained at least
      one product unit marked as a gift, or `null` if none has been
      set or the value is no longer valid.



---

### giftUnits
- giftUnits: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of product units in orders for the customer
      that were marked as a gift, or `null` if none has been set
      or the value is no longer valid.



---

### lastOrderDate
- lastOrderDate: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the date of the last order for the customer, or `null`
      if there are no orders for the customer.



---

### orderValue
- orderValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the lifetime order value of the customer, or `null`
      if none has been set or the value is no longer valid.



---

### orderValueMonth
- orderValueMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the order value of the customer, over the most recent 30 days,
      or `null` if none has been set or the value is no longer valid.



---

### orders
- orders: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the orders of the customer, or `null` if none
      has been set or the value is no longer valid.



---

### productMastersOrdered
- productMastersOrdered: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns an array containing the master product SKUs of variation products
      in orders for the customer, or an empty collection if no SKUs have been
      set or the collection of SKUs is no longer valid. There is no specific
      limit on the number of SKUs that will be returned in the collection, but
      there is also no guarantee that it will contain the SKUs for all products
      ordered by the customer.



---

### productsAbandonedMonth
- productsAbandonedMonth: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns an array containing the SKUs of products in baskets abandoned
      by the customer in the last 30 days, or an empty collection if no SKUs
      have been set or the collection is no longer valid.  There is no specific
      limit on the number of SKUs that will be returned in the collection, but
      there is also no guarantee that it will contain the SKUs for all products
      in baskets abandoned by the customer.



---

### productsOrdered
- productsOrdered: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns an array containing the SKUs of products in orders
      for the customer, or an empty collection if no SKUs have been set or the
      collection of SKUs is no longer valid.  There is no specific limit on the
      number of SKUs that will be returned in the collection, but there is also
      no guarantee that it will contain the SKUs for all products ordered by
      the customer.



---

### productsViewedMonth
- productsViewedMonth: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns an array containing the SKUs of products viewed by the
      customer in the last 30 days, or an empty collection if no SKUs have been
      set or the collection is no longer valid.  There is no specific limit on
      the number of SKUs that will be returned in the collection, but there is
      also no guarantee that it will contain the SKUs for all products viewed
      by the customer.



---

### returnValue
- returnValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the returned revenue of the customer, or `null`
      if none has been set or the value is no longer valid.



---

### returns
- returns: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of returns of the customer, or `null`
      if none has been set or the value is no longer valid.



---

### sourceCodeOrders
- sourceCodeOrders: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of orders for the customer where a source code was
      in effect, or `null` if none has been set or the value
      is no longer valid.



---

### topCategoriesOrdered
- topCategoriesOrdered: [String\[\]](TopLevel.String.md) `(read-only)`
  - : Returns an array containing the IDs of up to the top 20 categories for
      customer orders, or an empty list if no categories have been set or the
      list of categories is no longer valid. The top category is the one for
      which the most orders for the customer contained at least one product
      found in that category.



---

### visitsMonth
- visitsMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the visits of the customer, over the most recent 30 days,
      or `null` if none has been set or the value
      is no longer valid.



---

### visitsWeek
- visitsWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the visits of the customer, over the most recent 7 days,
      or `null` if none has been set or the value
      is no longer valid.



---

### visitsYear
- visitsYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the visits of the customer, over the most recent 365 days,
      or `null` if none has been set or the value
      is no longer valid.



---

## Method Details

### getAvgOrderValue()
- getAvgOrderValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average order value of the customer, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average order size.


---

### getDiscountValueWithCoupon()
- getDiscountValueWithCoupon(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the discount value resulting from coupons, that has been applied
      to orders of the customer, or `null` if none has been set or
      the value is no longer valid.


    **Returns:**
    - the discount value resulting from coupons.


---

### getDiscountValueWithoutCoupon()
- getDiscountValueWithoutCoupon(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the discount value resulting from promotions other than coupons,
      that has been applied to orders of the customer, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the discount value resulting from promotions other than coupons.


---

### getGiftOrders()
- getGiftOrders(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of orders for the Customer that contained at least
      one product unit marked as a gift, or `null` if none has been
      set or the value is no longer valid.


    **Returns:**
    - the number of gift orders.


---

### getGiftUnits()
- getGiftUnits(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of product units in orders for the customer
      that were marked as a gift, or `null` if none has been set
      or the value is no longer valid.


    **Returns:**
    - the number of gift product units.


---

### getLastOrderDate()
- getLastOrderDate(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the date of the last order for the customer, or `null`
      if there are no orders for the customer.


    **Returns:**
    - the date of the last order for the customer.


---

### getOrderValue()
- getOrderValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the lifetime order value of the customer, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the lifetime value.


---

### getOrderValueMonth()
- getOrderValueMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the order value of the customer, over the most recent 30 days,
      or `null` if none has been set or the value is no longer valid.


    **Returns:**
    - the value over the last 30 days.


---

### getOrders()
- getOrders(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the orders of the customer, or `null` if none
      has been set or the value is no longer valid.


    **Returns:**
    - the orders.


---

### getProductMastersOrdered()
- getProductMastersOrdered(): [String\[\]](TopLevel.String.md)
  - : Returns an array containing the master product SKUs of variation products
      in orders for the customer, or an empty collection if no SKUs have been
      set or the collection of SKUs is no longer valid. There is no specific
      limit on the number of SKUs that will be returned in the collection, but
      there is also no guarantee that it will contain the SKUs for all products
      ordered by the customer.


    **Returns:**
    - a collection containing the master product SKUs of variation
              products that were ordered.



---

### getProductsAbandonedMonth()
- getProductsAbandonedMonth(): [String\[\]](TopLevel.String.md)
  - : Returns an array containing the SKUs of products in baskets abandoned
      by the customer in the last 30 days, or an empty collection if no SKUs
      have been set or the collection is no longer valid.  There is no specific
      limit on the number of SKUs that will be returned in the collection, but
      there is also no guarantee that it will contain the SKUs for all products
      in baskets abandoned by the customer.


    **Returns:**
    - a collection containing the SKUs of products that were abandoned.


---

### getProductsOrdered()
- getProductsOrdered(): [String\[\]](TopLevel.String.md)
  - : Returns an array containing the SKUs of products in orders
      for the customer, or an empty collection if no SKUs have been set or the
      collection of SKUs is no longer valid.  There is no specific limit on the
      number of SKUs that will be returned in the collection, but there is also
      no guarantee that it will contain the SKUs for all products ordered by
      the customer.


    **Returns:**
    - a collection containing the SKUs of products that were ordered.


---

### getProductsViewedMonth()
- getProductsViewedMonth(): [String\[\]](TopLevel.String.md)
  - : Returns an array containing the SKUs of products viewed by the
      customer in the last 30 days, or an empty collection if no SKUs have been
      set or the collection is no longer valid.  There is no specific limit on
      the number of SKUs that will be returned in the collection, but there is
      also no guarantee that it will contain the SKUs for all products viewed
      by the customer.


    **Returns:**
    - a collection containing the SKUs of products that were ordered.


---

### getReturnValue()
- getReturnValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the returned revenue of the customer, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the returned revenue.


---

### getReturns()
- getReturns(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of returns of the customer, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the returns.


---

### getSourceCodeOrders()
- getSourceCodeOrders(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of orders for the customer where a source code was
      in effect, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the number of orders with source codes in effect.


---

### getTopCategoriesOrdered()
- getTopCategoriesOrdered(): [String\[\]](TopLevel.String.md)
  - : Returns an array containing the IDs of up to the top 20 categories for
      customer orders, or an empty list if no categories have been set or the
      list of categories is no longer valid. The top category is the one for
      which the most orders for the customer contained at least one product
      found in that category.


    **Returns:**
    - a list containing the top 20 categories.


---

### getVisitsMonth()
- getVisitsMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the visits of the customer, over the most recent 30 days,
      or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the visits over the last 30 days.


---

### getVisitsWeek()
- getVisitsWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the visits of the customer, over the most recent 7 days,
      or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the visits over the last 7 days.


---

### getVisitsYear()
- getVisitsYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the visits of the customer, over the most recent 365 days,
      or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the visits over the last 365 days.


---


