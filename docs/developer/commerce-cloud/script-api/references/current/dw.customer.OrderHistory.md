---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b33e02d50da3dec9d1ddcfeff88b8804a24510c8958d1e0cafff2c2e7024697
title: Class OrderHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.OrderHistory.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b90e5a813c55b1bb5fbdf77e1d8f43d96d2897a2755b16d9e446abe12447b4c
products:
  - B2C Commerce
---

# Class OrderHistory

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.OrderHistory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md)

The class provides access to past orders of the customer.


**Note:** This class allows access to sensitive financial and cardholder data. Pay special attention to PCI DSS
v3. requirements 1, 3, 7, and 9. It also allows access to sensitive personal and private information. Pay attention
to appropriate legal and regulatory requirements related to this data.
**Note:** The following methods do not work with Salesforce Order Management orders.



## Property Summary

| Property | Description |
| --- | --- |
| [orderCount](#ordercount): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of orders the customer has placed in the store. |
| [orders](#orders): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md) `(read-only)` | Retrieves the order history for the customer in the current storefront site. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getOrderCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordercount)() | Returns the number of orders the customer has placed in the store. |
| [getOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getorders)() | Retrieves the order history for the customer in the current storefront site. |
| [getOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordersstring-string-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Retrieves the order history for the customer in the current storefront site. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### orderCount
- orderCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of orders the customer has placed in the store.
      
      
      If the customer is anonymous, this method always returns zero. If an active data record is available for this
      customer, the orders count is retrieved from that record, otherwise a real-time query is used to get the count.



---

### orders
- orders: [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md) `(read-only)`
  - : Retrieves the order history for the customer in the current storefront site.
      
      
      If the result exceeds 1000 orders, only the first 1000 orders are retrieved. Same as
      
      
      ```
      orderHistory.getOrders( null, "creationDate DESC" )
      ```
      
      
      
      
      
      It is strongly recommended to call `[SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)` on the returned
      SeekableIterator if not all of its elements are being retrieved. This will ensure the proper cleanup of system
      resources.


    **See Also:**
    - [getOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordersstring-string-object)


---

## Method Details

### getOrderCount()
- getOrderCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of orders the customer has placed in the store.
      
      
      If the customer is anonymous, this method always returns zero. If an active data record is available for this
      customer, the orders count is retrieved from that record, otherwise a real-time query is used to get the count.


    **Returns:**
    - the number of orders the customer has placed in the store.


---

### getOrders()
- getOrders(): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : Retrieves the order history for the customer in the current storefront site.
      
      
      If the result exceeds 1000 orders, only the first 1000 orders are retrieved. Same as
      
      
      ```
      orderHistory.getOrders( null, "creationDate DESC" )
      ```
      
      
      
      
      
      It is strongly recommended to call `[SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)` on the returned
      SeekableIterator if not all of its elements are being retrieved. This will ensure the proper cleanup of system
      resources.


    **Returns:**
    - the orders

    **See Also:**
    - [getOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordersstring-string-object)


---

### getOrders(String, String, Object...)
- getOrders(query: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), sortString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), params: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : Retrieves the order history for the customer in the current storefront site.
      
      
      If the result exceeds 1000 orders, only the first 1000 orders are retrieved. Optionally, you can retrieve a subset
      of the orders by specifying a query. At maximum 3 expressions are allowed to be specified and no custom attribute
      expressions are allowed.
      
      
      
      
      It is strongly recommended to call `[SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)` on the returned
      SeekableIterator if not all of its elements are being retrieved. This will ensure the proper cleanup of system
      resources.
      
      
      Example:
      
      
      ```
                 var orderHistory : dw.customer.OrderHistory = customer.getOrderHistory();
                 var orders = orderHistory.getOrders("status = {0}", "creationDate DESC", dw.order.Order.ORDER_STATUS_NEW);
                 for each (var order : dw.order.Order in orders) {
                     // ... process orders
                 }
                 orders.close();
      ```


    **Parameters:**
    - query - optional query
    - sortString - optional sort string
    - params - optional parameters for the query

    **Returns:**
    - the orders


---


