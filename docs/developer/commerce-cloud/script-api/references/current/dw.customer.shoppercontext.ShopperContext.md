---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bd68d27f842f084b37c978f9791b6aa061ba461724bfb5ec5c76f43f2c78d62
title: Class ShopperContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.shoppercontext.ShopperContext.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc05e7373482f51ec8f206c8b34e9a1daf20c57ca4ab64875b67d6b78d963b6f
products:
  - B2C Commerce
---

# Class ShopperContext

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.shoppercontext.ShopperContext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md)

The class represents Shopper Context. It is used to manage personalized shopping experiences on your storefront.


Shopper Context is used to personalize shopper experiences with context values such as custom session attributes,
assignment qualifiers, geolocation, clientIP address, effective date time, source code, coupon code and customer
groups.




When Shopper Context is set for a shopper, the context is applied in the next request and can activate promotions or
price books assigned to customer groups, source codes, or stores (via assignments).
Also see: [ShopperContextMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContextMgr.md)



## Property Summary

| Property | Description |
| --- | --- |
| [assignmentQualifiers](#assignmentqualifiers): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) | Returns the assignment qualifiers from the Shopper Context. |
| [clientIP](#clientip): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the IP address of the client from the Shopper Context. |
| [couponCodes](#couponcodes): [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md) | Returns the Coupon codes from the Shopper Context. |
| [customQualifiers](#customqualifiers): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) | Returns the custom qualifiers from the Shopper Context. |
| [customerGroupIDs](#customergroupids): [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md) | Returns customer group IDs from the Shopper Context to apply. |
| [effectiveDateTime](#effectivedatetime): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) | Returns the effective date time from the Shopper Context. |
| [geolocation](#geolocation): [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md) | Returns the geographic location from the Shopper Context. |
| [sourceCode](#sourcecode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the source code from the Shopper Context. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [ShopperContext](#shoppercontext)() | Constructor for ShopperContext. |

## Method Summary

| Method | Description |
| --- | --- |
| [getAssignmentQualifiers](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#getassignmentqualifiers)() | Returns the assignment qualifiers from the Shopper Context. |
| [getClientIP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#getclientip)() | Returns the IP address of the client from the Shopper Context. |
| [getCouponCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#getcouponcodes)() | Returns the Coupon codes from the Shopper Context. |
| [getCustomQualifiers](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#getcustomqualifiers)() | Returns the custom qualifiers from the Shopper Context. |
| [getCustomerGroupIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#getcustomergroupids)() | Returns customer group IDs from the Shopper Context to apply. |
| [getEffectiveDateTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#geteffectivedatetime)() | Returns the effective date time from the Shopper Context. |
| [getGeolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#getgeolocation)() | Returns the geographic location from the Shopper Context. |
| [getSourceCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#getsourcecode)() | Returns the source code from the Shopper Context. |
| [setAssignmentQualifiers](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#setassignmentqualifiersmap)([Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)) | Sets the assignment qualifiers in the Shopper Context. |
| [setClientIP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#setclientipstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the IP address of the client in the Shopper Context. |
| [setCouponCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#setcouponcodesset)([Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)) | Sets the Coupon codes in the Shopper Context. |
| [setCustomQualifiers](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#setcustomqualifiersmap)([Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)) | Sets the session custom attributes as custom qualifiers in the Shopper Context. |
| [setCustomerGroupIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#setcustomergroupidsset)([Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)) | Sets the customer group IDs for the Shopper Context to apply. |
| [setEffectiveDateTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#seteffectivedatetimedate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Sets the effective date time for the context to apply. |
| [setGeolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#setgeolocationgeolocation)([Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)) | Sets the geographic location of the client in the Shopper Context. |
| [setSourceCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.shoppercontext.ShopperContext.md#setsourcecodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the source code for the Shopper Context to apply. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### assignmentQualifiers
- assignmentQualifiers: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the assignment qualifiers from the Shopper Context. Assignment qualifiers are set when using the
      assignment framework to trigger pricing and promotion experiences for Products, Product Search, Basket, Shipping
      methods etc.



---

### clientIP
- clientIP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the IP address of the client from the Shopper Context.


---

### couponCodes
- couponCodes: [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)
  - : Returns the Coupon codes from the Shopper Context.


---

### customQualifiers
- customQualifiers: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the custom qualifiers from the Shopper Context. Custom qualifiers contain the custom session attributes
      set in the Shopper Context.



---

### customerGroupIDs
- customerGroupIDs: [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)
  - : Returns customer group IDs from the Shopper Context to apply. The customer group IDs set in Shopper Context
      evaluate to customer groups that trigger the promotions (campaign assignment) assigned to the customer groups.



---

### effectiveDateTime
- effectiveDateTime: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the effective date time from the Shopper Context. With the effective date time you can retrieve
      promotions that are active at a particular time. For example, "Shop the Future" use cases.



---

### geolocation
- geolocation: [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)
  - : Returns the geographic location from the Shopper Context.


---

### sourceCode
- sourceCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the source code from the Shopper Context. The source code set in Shopper Context evaluates to source code
      group that triggers the promotion (campaign assignment) and Price books (assigned to Source code group).



---

## Constructor Details

### ShopperContext()
- ShopperContext()
  - : Constructor for ShopperContext.
      
      
      This constructor is used to create an empty object. The object will be empty and must be populated with the
      appropriate setter methods. For example:
      
      ```
      ShopperContext context = new ShopperContext();
      context.setSourceCode( "sourcecode" );
      ShopperContextMgr.setShopperContext( context, true );
      ```



---

## Method Details

### getAssignmentQualifiers()
- getAssignmentQualifiers(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the assignment qualifiers from the Shopper Context. Assignment qualifiers are set when using the
      assignment framework to trigger pricing and promotion experiences for Products, Product Search, Basket, Shipping
      methods etc.


    **Returns:**
    - A map of assignment qualifiers set in the Shopper Context.


---

### getClientIP()
- getClientIP(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the IP address of the client from the Shopper Context.

    **Returns:**
    - The IP address of the client set in the Shopper Context.


---

### getCouponCodes()
- getCouponCodes(): [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)
  - : Returns the Coupon codes from the Shopper Context.

    **Returns:**
    - The Coupon codes set in the Shopper Context.


---

### getCustomQualifiers()
- getCustomQualifiers(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the custom qualifiers from the Shopper Context. Custom qualifiers contain the custom session attributes
      set in the Shopper Context.


    **Returns:**
    - A map containing the custom qualifiers set in the Shopper Context.


---

### getCustomerGroupIDs()
- getCustomerGroupIDs(): [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)
  - : Returns customer group IDs from the Shopper Context to apply. The customer group IDs set in Shopper Context
      evaluate to customer groups that trigger the promotions (campaign assignment) assigned to the customer groups.


    **Returns:**
    - The customer group IDs for the Shopper Context to apply.


---

### getEffectiveDateTime()
- getEffectiveDateTime(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the effective date time from the Shopper Context. With the effective date time you can retrieve
      promotions that are active at a particular time. For example, "Shop the Future" use cases.


    **Returns:**
    - The effective date time in UTC for the Shopper Context to apply.


---

### getGeolocation()
- getGeolocation(): [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)
  - : Returns the geographic location from the Shopper Context.

    **Returns:**
    - The geographic location set in the Shopper Context.


---

### getSourceCode()
- getSourceCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the source code from the Shopper Context. The source code set in Shopper Context evaluates to source code
      group that triggers the promotion (campaign assignment) and Price books (assigned to Source code group).


    **Returns:**
    - The source code for the Shopper Context to apply.


---

### setAssignmentQualifiers(Map)
- setAssignmentQualifiers(assignmentQualifiers: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)): void
  - : Sets the assignment qualifiers in the Shopper Context. Assignment qualifiers are set when using the assignment
      framework to trigger pricing and promotion experiences for Products, Product Search, Basket, Shipping methods
      etc.
      
      
      **Example: Assignment qualifier for store can be set as follows: **
      
      ```
       var assignmentQualifiers = new dw.util.HashMap();
       assignmentQualifiers.put( "storeId", "Boston" );
       ShopperContext context = new ShopperContext();
       context.setAssignmentQualifiers( customQualifiers );
       ShopperContextMgr.setShopperContext( context, true );
      ```


    **Parameters:**
    - assignmentQualifiers - A map which contains the assignment qualifiers to save in the Shopper Context.


---

### setClientIP(String)
- setClientIP(clientIP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the IP address of the client in the Shopper Context. The client IP evaluates to a geolocation. If the client
      IP address is not a valid IPv4/IPv6 address an error is thrown.


    **Parameters:**
    - clientIP - The IP Address of the client to set in the Shopper Context.


---

### setCouponCodes(Set)
- setCouponCodes(couponCodes: [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)): void
  - : Sets the Coupon codes in the Shopper Context. When you set coupon codes, it is saved as context for subsequent
      requests and can then trigger promotions via the campaign which are tied to the coupon. A maximum of 5 coupon
      codes can be set in the ShopperContext.


    **Parameters:**
    - couponCodes - The set of coupon codes to set in the Shopper Context. A maximum of 5 coupon codes per             ShopperContext are allowed.


---

### setCustomQualifiers(Map)
- setCustomQualifiers(customQualifiers: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)): void
  - : Sets the session custom attributes as custom qualifiers in the Shopper Context. Custom qualifiers are set when
      you want to trigger pricing and promotion experiences using a dynamic session-based customer groups.
      
      
      **Example: A session custom attribute 'device\_type' can be saved as follows: **
      
      ```
       var customQualifiers = new dw.util.HashMap();
       customQualifiers.put( "deviceType", "iPad" );
       ShopperContext context = new ShopperContext();
       context.setCustomQualifiers( customQualifiers );
       ShopperContextMgr.setShopperContext( context, true );
      ```


    **Parameters:**
    - customQualifiers - A map which contains the custom session attributes to save in the Shopper Context.


---

### setCustomerGroupIDs(Set)
- setCustomerGroupIDs(customerGroupIDs: [Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)): void
  - : Sets the customer group IDs for the Shopper Context to apply. Set the customer group IDs to evaluate customer
      groups that trigger the promotions (campaign assignment) assigned to the customer groups.


    **Parameters:**
    - customerGroupIDs - The customer group IDs for the Shopper Context to apply.


---

### setEffectiveDateTime(Date)
- setEffectiveDateTime(effectiveDateTime: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): void
  - : Sets the effective date time for the context to apply. With the effective date time you can retrieve promotions
      that are active at a particular time. For example, "Shop the Future" use cases.


    **Parameters:**
    - effectiveDateTime - The effective date time to set in the Shopper Context.


---

### setGeolocation(Geolocation)
- setGeolocation(geolocation: [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)): void
  - : Sets the geographic location of the client in the Shopper Context. When you set a geolocation, it is saved as
      context for subsequent requests. This overrides any context previously saved using clientIP in the Shopper
      Context.


    **Parameters:**
    - geolocation - The geographic location of the client to set in the Shopper Context.


---

### setSourceCode(String)
- setSourceCode(sourceCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the source code for the Shopper Context to apply. Set the source code to evaluate source code group that
      triggers the promotion (campaign assignment) and Price books (assigned to Source code group).


    **Parameters:**
    - sourceCode - The source code to set in the Shopper Context.


---


