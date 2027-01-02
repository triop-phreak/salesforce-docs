---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c444959311f8dd0602c861b335e4417dae4654b8d07a0e3874970672589652d4
title: Class OrderMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.OrderMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a89965da6ac977384cb31dde6e4cb173be2b1bd943909b1abb91b5193f3297c8
products:
  - B2C Commerce
---

# Class OrderMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.OrderMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md)



Provides static helper methods for managing orders.




Pipelet GetOrder and methods provided to access orders such as [getOrder(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#getorderstring) and
[searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object) can be limited by the site preference 'Limit Storefront Order
Access'. An insecure order access occurs in a storefront session when all of the following are true:

- The current storefront session isn’t the session in which the order was created.
- The session customer doesn’t match the order customer.
- The order status isn’t CREATED.

When an order is accessed in an insecure manner:

- If the preference is ACTIVE, the action is disallowed and a SecurityException with a message  beginning 'Unauthorized access to order' is thrown.
- If the preference is NOT ACTIVE, a SecurityException with a message beginning 'Unauthorized  access to order' is logged as an error.

In addition, the storefront should ensure the shopper is properly authenticated and authorized to read
or modify the content of an order object. For more information, see [Access Control](https://help.salesforce.com/s/articleView?id=cc.b2c\_developer\_authentication\_and\_authorization.htm).


Don’t use dw.order.OrderMgr.searchOrder methods or [processOrders(Function, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#processordersfunction-string-object)
immediately after creating or updating an order. The order search index updates asynchronously, typically within seconds but occasionally longer depending on search service load, so it
might not include very recent changes. Instead, do one of the following:

- In the same request, pass the dw.order.Order object reference to the followup logic.
- For storefront use cases, especially when passing the order reference to a third party, use the  order token for security by using [getOrder(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#getorderstring-string).

When implementing order history functionality, don't use the search or query methods in this class. Instead, use
[OrderHistory.getOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordersstring-string-object).



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                                                            | Description                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| static [attemptOrderTransition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#attemptordertransitionorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                     | <p>  Evaluates remaining checkout-lifecycle steps (gift-card capture, payment, post-payment fraud) for the installed  Commerce Apps and advances a step when it is ready. |
| static [cancelOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#cancelorderorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                                           | <p>  This method cancels an order.                                                                                                                                        |
| static [createOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md))                                                                                        | <p>  This method creates an order based on a basket.                                                                                                                      |
| static [createOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket-string)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                   | <p>  This method functions the same as [createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket), but allows the optional specification of  an `orderNo`.             |
| static [createOrderNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderno)()                                                                                                                      | <p>  Creates an order number.                                                                                                                                             |
| static [createOrderSequenceNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createordersequenceno)()                                                                                                      | <p>  Creates an order number.                                                                                                                                             |
| static [createShippingOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createshippingordersorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                         | <p>  Triggers the shipping order creation for an order.                                                                                                                   |
| static [describeOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#describeorder)()                                                                                                                      | <p>  Returns the meta data for Orders.                                                                                                                                    |
| static [emitOmsStatusEvent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#emitomsstatuseventstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                          | Emits an order status event for the order with the given order number.                                                                                                    |
| ~~static [failOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))~~                                                                                           | <p>  This method fails an unplaced order and is usually called if payment could not be authorized.                                                                        |
| static [failOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))                                                       | <p>  This method fails an unplaced order and is usually called if payment could not be authorized.                                                                        |
| static [getOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#getorderstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                              | <p>  Returns the order with the specified order number.                                                                                                                   |
| static [getOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#getorderstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                         | <p>  Resolves an order using the orderNumber and orderToken.                                                                                                              |
| static [placeOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#placeorderorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                                             | <p>  This method places an order and is usually called after payment has been authorized.                                                                                 |
| static [processOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#processordersfunction-string-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | <p>  Executes a user-definable function on a set of orders.                                                                                                               |
| ~~static [queryOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#queryorderstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))~~                                              | <p>  Searches for a single order instance.                                                                                                                                |
| ~~static [queryOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#queryordersmap-string)([Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~                                                         | <p>  Searches for order instances.                                                                                                                                        |
| ~~static [queryOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#queryordersstring-string-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))~~       | <p>  Searches for order instances.                                                                                                                                        |
| static [searchOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchorderstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                | <p>  Searches for a single order instance.                                                                                                                                |
| static [searchOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersmap-string)([Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                           | <p>  Searches for order instances.                                                                                                                                        |
| static [searchOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))         | <p>  Searches for order instances.                                                                                                                                        |
| static [undoCancelOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#undocancelorderorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                                   | <p>  This method is used to turn a CANCELLED order into an OPEN order.                                                                                                    |
| static [undoFailOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#undofailorderorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                                       | <p>  This method is used to turn a FAILED order into a CREATED order.                                                                                                     |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### attemptOrderTransition(Order)
- static attemptOrderTransition(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [OrderTransitionResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md)
  - : 
      
      Evaluates remaining checkout-lifecycle steps (gift-card capture, payment, post-payment fraud) for the installed
      Commerce Apps and advances a step when it is ready. The platform places the order when applicable steps complete,
      or fails it on a domain failure. A non-final result means a step is still pending; call again when that result
      arrives. Repeat calls skip already-completed applicable steps.
      
      
      
      
      Intended to be called from a payment or fraud Commerce App's webhook after it has updated the corresponding
      payment transaction information based on the results. Do not call
      [placeOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#placeorderorder) or
      [failOrder(Order, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean) directly. The platform will perform those actions
      automatically.
      
      
      
      
      Call this only after the order-creation transaction has committed so the order is durably in `CREATED`
      status. Remote gift-card, payment, and fraud provider work may run as part of this call; invoking it before that
      durable commit can leave remote side effects committed while a rolled-back create leaves no local order. This
      method may still participate in a later transaction for local order-state updates.


    **Parameters:**
    - order - the Order whose lifecycle should be evaluated for status transition

    **Returns:**
    - transition progress and result semantics: final results require no further processing in this invocation;
              non-final results remain pending. A final result can represent successful placement, a domain failure, or
              no attempt because the order is not in `CREATED` status.



---

### cancelOrder(Order)
- static cancelOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      This method cancels an order. Only orders in status OPEN, NEW, or COMPLETED can be cancelled.
      
      
      
      
      Setting of cancel code and cancel description can be done by calling
      `[Order.setCancelCode(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#setcancelcodestring)` and `[Order.setCancelDescription(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#setcanceldescriptionstring)`. \*
      If the order contains product or gift certificate line items associated with product list items, records of the
      purchase of the product list items will be removed.
      
      
      
      
      Inventory transactions and coupon redemptions associated with the order will be rolled back.
      
      
      
      
      It is important to consider that this method will cancel orders with gift certificate line items.
      
      
      
      
      If an order has any active post-processing objects (e.g. shipping orders, returns, appeasements), then it cannot
      be cancelled directly. Its status is set automatically, based on the statuses of its post-processing objects. To
      cancel such an order, you must cancel all related post-processing objects.
      
      
      
      
      If your B2C Commerce instance is integrated with Order Management, then you manage order statuses in Order
      Management. Use Order Management API endpoints.


    **Parameters:**
    - order - the order to be cancelled

    **Returns:**
    - Status 'OK' or 'ERROR'


---

### createOrder(Basket)
- static createOrder(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
  - : 
      
      This method creates an order based on a basket. If successful, the new order will be in status
      [Order.ORDER_STATUS_CREATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_created). The basket will be removed from the session and marked for removal.
      
      
      
      
      This method throws an APIException with type 'CreateOrderException' if any of the following conditions are
      encountered:
      
      - any of the totals (net, gross, tax) of the basket is N/A
      - any of the product items is not available (this takes previously reserved items into account)
      - any campaign-based coupon in the basket is invalid (see [CouponLineItem.isValid()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CouponLineItem.md#isvalid)
      - a fraud Commerce App blocks order creation
      - the basket represents an order being edited, but the order has already been replaced by another order
      - the basket represents an order being edited, but the customer associated with the original order is not the  same as the current customer
      
      
      
      
      
      The method removes all empty shipments from the basket before creating the order. A shipment is said to be empty
      if all of the following are true:
      
      - it contains no product or gift certificate line items
      - all total prices (net, gross, tax) are 0.0
      
      
      
      
      
      This method decrements inventory for all products contained in the order. A previous call to
      [Basket.reserveInventory()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventory) is unnecessary and discouraged within the same request. The method
      takes any items with reserved inventory into account, allowing an early reservation of items, e.g. at the
      beginning of the checkout process. As described above, an APIException is thrown if any item is not available.
      
      
      
      
      If the basket contains product or gift certificate line items associated with product list items, the method
      updates the purchased quantity of the product list items; see
      [ProductListItem.getPurchasedQuantity()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getpurchasedquantity).
      
      
      
      
      The system generates an order number via hook [OrderHooks.createOrderNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.OrderHooks.md#createorderno). If no hook is
      registered for the endpoint, the number is generated by calling [createOrderSequenceNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createordersequenceno). The format of
      the number is based on the Order Number scheme defined in the Sequence Numbers preference configured for the site
      or organization. The number is guaranteed to be unique, but is not guaranteed to be sequential. It can be higher
      or lower than a previously created number. As a result, sorting orders by order number is not guaranteed to sort
      them in their order of creation.
      
      
      
      
      This method must not be used with the **ReserveInventoryForOrder** pipelet or
      [Basket.reserveInventory()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventory) in the same request.
      
      
      
      
      When an order is created, search results don't include it until the next asynchronous update of the order search
      index. See [OrderMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md).
      
      
      
      
      Please note that this method might result in an order with a different customer ID than the originating
      registered customer attached to the session. This happens if a registered customer logs in with the "RememberMe"
      flag set to `true`, but is later logged out (either explicitly, or automatically via session
      expiration) before calling this method. This is due to the internal order creation logic, which creates a new
      guest customer and attaches it to the order in such cases. To avoid this situation, have your custom code verify
      that the customer is authenticated before it calls this method.
      
      
      
      
      **Using createOrder in Custom APIs and hooks**
      
      
      
      
      This method was designed for controller-based storefronts. To create an order in an API-driven (headless)
      storefront, use the Orders API (`POST /orders` of the Shopper Orders API or the OCAPI Shop API) where
      possible. The Orders API runs the order creation hooks (for example `dw.ocapi.shop.order.beforePOST`
      and `dw.ocapi.shop.order.afterPOST`) and validates the basket for order creation with its own checks.
      Calling this method from a Custom API or from a hook doesn't run the Orders API hooks or the Orders API basket
      validation; the method applies only its own basket checks (see below). If you call it from there anyway, observe
      the following.
      
      
      
      
      Transactions:
      
      - If the transaction is rolled back, the order and the coupon redemptions are discarded and the inventory that  the method reserved is released. Depending on the inventory configuration, the reservation is canceled only  after the rollback, so the inventory might not be available again immediately. If the transaction is already  marked as rollback only when the method is called and the basket is valid, the method throws an exception that  isn't a CreateOrderException. This exception is thrown only after the order has been created and the inventory  has been evaluated.
      - A Custom API script is executed inside a transaction opened by the platform. For requests other than  `GET`the transaction is committed when the script returns normally and rolled back when the script  throws an exception. For `GET`requests the transaction is marked as rollback only before the script  is called, so the method always throws an exception in a `GET`Custom API. Use  `POST`, `PUT`, `PATCH`or `DELETE`for Custom API endpoints that  create orders.
      - Hooks that run as part of a request that modifies data, such as `dw.ocapi.shop.order.beforePOST`and `dw.ocapi.shop.order.afterPOST`, share the transaction of the request. Hooks of `GET`requests and all `modify*Response`hooks (for example  `dw.ocapi.shop.order.modifyPOSTResponse`) are executed in a transaction that is marked as rollback  only, so the method always throws an exception there. Don't create orders in these hooks.
      - Only a failed basket validation (see below) leaves the transaction usable. In all other failure cases the  transaction is marked as rollback only, even if your script catches the exception. This includes failures that  are also reported as a CreateOrderException, such as an unavailable product or a declined fraud check. So  catching a CreateOrderException doesn't mean that the transaction can still be committed. Nothing else that was  changed in the same transaction is committed anymore. In a Custom API the request then fails with an error when  the platform tries to commit the transaction after the script returns, even if the script returns its own error  response, for example with `RESTResponseMgr.createError`.
      - If the order number hook `dw.order.createOrderNo`is registered and no order number is passed, it  is called from within this method. Don't call `createOrder`from that hook.
      
      
      
      
      
      Basket and session:
      
      - Among other checks, the basket must be open, contain at least one product or gift certificate line item,  have available totals (calculate the totals first), consistent shipping method and payment method currencies,  valid campaign-based coupons and a customer. If it doesn't, the method throws a CreateOrderException and the  transaction isn't marked as rollback only. The exception carries no cause. The cause is only written to the  error log.
      - A basket that was already used to create an order has the status "order created" and can't be used again.  A second call with that basket throws a CreateOrderException.
      - **Currency:**The method fails with a CreateOrderException if the basket currency doesn't equal the  currency of the current session, or if the basket currency isn't an allowed currency of the site. This check also  applies when the method is called from a Custom API or a hook. A Custom API request runs in a separate session  that isn't shared with the shopper's storefront session. The currency of that session is the default currency  of the site unless you change it. On a multi-currency site the currency of the basket can differ from it. In that  case set the session currency before calling the method, for example  `session.setCurrency(Currency.getCurrency(basket.getCurrencyCode()))`.
      - **Customer:**The customer of the order is read from the session if the request is a storefront request,  and from the basket for all other requests, including Custom API and hook requests. Make sure that the basket  belongs to the shopper for whom the order is created. [BasketMgr.getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket)and  [BasketMgr.getBasket(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getbasketstring)return only baskets of the session customer.
      - A Custom API needs a customer in the session to access a basket. For this, secure the endpoint with  a shopper token (SLAS).
      
      
      
      
      
      Usage:
      
      
      
      
      
      
      ```
      var basket : Basket; // known
      try
      {
        var order : Order = OrderMgr.createOrder(basket);
      }
      catch (e if e instanceof APIException && e.type === 'CreateOrderException')
      {
        // handle e
      }
      ```
      
      
      
      
      
      Usage in a Custom API (`POST` endpoint; the surrounding transaction is committed by the platform when
      the function returns):
      
      
      
      
      
      
      ```
      var OrderMgr = require('dw/order/OrderMgr');
      var BasketMgr = require('dw/order/BasketMgr');
      var Currency = require('dw/util/Currency');
      var RESTResponseMgr = require('dw/system/RESTResponseMgr');
      
      exports.createOrderFromBasket = function () {
        var basket = BasketMgr.getCurrentBasket();
        if (!basket) {
          return RESTResponseMgr.createError(404, 'basket-not-found').render();
        }
      
        // align the session currency with the basket currency
        if (session.getCurrency().getCurrencyCode() !== basket.getCurrencyCode()) {
          session.setCurrency(Currency.getCurrency(basket.getCurrencyCode()));
        }
      
        // throws a CreateOrderException, see above; let it fail the request
        var order = OrderMgr.createOrder(basket);
        // authorize the payment here, then place the order, for example with OrderMgr.placeOrder(order)
      
        return RESTResponseMgr.createSuccess({ orderNo: order.getOrderNo() }).render();
      };
      ```


    **Parameters:**
    - basket - basket to create an order for

    **Returns:**
    - a new order

    **Throws:**
    - dw.order.CreateOrderException - indicates the order could not be created


---

### createOrder(Basket, String)
- static createOrder(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md), orderNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
  - : 
      
      This method functions the same as [createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket), but allows the optional specification of
      an `orderNo`. The `orderNo` must be unique within the context of a site.
      
      
      
      
      If the `orderNo` is not specified, the behavior is the same as that of
      [createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket). In that case, the system generates an order number via hook
      [OrderHooks.createOrderNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.OrderHooks.md#createorderno). If no hook is registered for the endpoint, the number is
      generated by calling [createOrderSequenceNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createordersequenceno). The format of the number is based on the Order Number
      scheme defined in the Sequence Numbers preference configured for the site or organization. The number is
      guaranteed to be unique, but is not guaranteed to be sequential. It can be higher or lower than a previously
      created number. As a result, sorting orders by order number is not guaranteed to sort them in their order of
      creation.
      
      
      
      
      This method must not be used with the **ReserveInventoryForOrder** pipelet or
      [Basket.reserveInventory()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventory) in the same request.
      
      
      
      
      When an order is created, search results don't include it until the next asynchronous update of the order search
      index. See [OrderMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md).
      
      
      
      
      Please note that this method might result in an order with a different customer ID than the originating
      registered customer attached to the session. This happens if a registered customer logs in with the "RememberMe"
      flag set to `true`, but is later logged out (either explicitly, or automatically via session
      expiration) before calling this method. This is due to the internal order creation logic, which creates a new
      guest customer and attaches it to the order in such cases. To avoid this situation, have your custom code verify
      that the customer is authenticated before it calls this method.
      
      
      
      
      Transaction handling, the required session currency, and restrictions for Custom APIs and hooks are the same as
      for [createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket). See the section "Using createOrder in Custom APIs and hooks" there.
      
      
      
      
      Usage:
      
      
      
      
      
      
      ```
      var basket : Basket; // known
      var orderNo : String; // known
      try
      {
        var order : Order = OrderMgr.createOrder(basket, orderNo);
      }
      catch (e if e instanceof APIException && e.type === 'CreateOrderException')
      {
        // handle e
      }
      ```


    **Parameters:**
    - basket - basket to create an order for
    - orderNo - optional order number; if `null` is specified, an order number is generated

    **Returns:**
    - a new order

    **Throws:**
    - dw.order.CreateOrderException - indicates the order could not be created


---

### createOrderNo()
- static createOrderNo(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Creates an order number.
      
      
      
      
      The order number is created via hook [OrderHooks.createOrderNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.OrderHooks.md#createorderno). If no hook is registered
      for the endpoint, the number is generated by calling [createOrderSequenceNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createordersequenceno). The format of the number
      is based on the Order Number scheme defined in the Sequence Numbers preference configured for the site or
      organization.
      
      
      
      
      The number is guaranteed to be unique, but is not guaranteed to be sequential. It can be higher or lower than a
      previously created number. As a result, sorting orders by order number is not guaranteed to sort them in their
      order of creation.


    **Returns:**
    - an available order number

    **Throws:**
    - CreateException - if order number creation failed


---

### createOrderSequenceNo()
- static createOrderSequenceNo(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 
      
      Creates an order number.
      
      
      
      
      The format of the number is based on the Order Number scheme defined in the Sequence Numbers preference
      configured for the site or organization.
      
      
      
      
      The number is guaranteed to be unique, but is not guaranteed to be sequential. It can be higher or lower than a
      previously created number. As a result, sorting orders by order number is not guaranteed to sort them in their
      order of creation.


    **Returns:**
    - an available order number

    **Throws:**
    - CreateException - if order number creation failed


---

### createShippingOrders(Order)
- static createShippingOrders(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Triggers the shipping order creation for an order.
      
      
      
      
      Must be run outside of a transaction. Will call hooks of the shipping order creation process, which are:
      
      - [ShippingOrderHooks.extensionPointPrepareCreateShippingOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.ShippingOrderHooks.md#extensionpointpreparecreateshippingorders)
      - [ShippingOrderHooks.extensionPointCreateShippingOrders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.ShippingOrderHooks.md#extensionpointcreateshippingorders)
      - [ShippingOrderHooks.extensionPointAfterStatusChange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.ShippingOrderHooks.md#extensionpointafterstatuschange)
      - [ShippingOrderHooks.extensionPointNotifyStatusChange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.ShippingOrderHooks.md#extensionpointnotifystatuschange)
      
      
      
      
      
      As a result, zero, one, or multiple [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md)s are created.
      
      
      Order post-processing APIs (gillian) are now inactive by default and will throw an exception if accessed.
      Activation needs preliminary approval by Product Management. Please contact support in this case. Existing
      customers using these APIs are not affected by this change and can use the APIs until further notice.


    **Parameters:**
    - order - the order to run the shipping order creation for

    **Returns:**
    - Status 'OK' or 'ERROR' with an error message


---

### describeOrder()
- static describeOrder(): [ObjectTypeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectTypeDefinition.md)
  - : 
      
      Returns the meta data for Orders.


    **Returns:**
    - the meta data for Orders.


---

### emitOmsStatusEvent(String)
- static emitOmsStatusEvent(orderNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Emits an order status event for the order with the given order number. This method is the Script API equivalent
      of the corresponding REST API [emitOmsStatusEvent](https://developer.salesforce.com/docs/commerce/commerce-api/references/orders?meta=emitOmsStatusEvent)
      and requires a site context.
      
      
      The event only has an effect for orders that were created in a social channel. For any other order, the call is
      a no-op.
      
      
      
      
      The event contains only the order number, no order data. It is queued and processed asynchronously. When it is
      processed, the current state of the order is obtained through the `sfcc.app.oms.order.retrieve` hook,
      which returns the order document. The hook decides where the data comes from: it can contact an external
      system, or it can stay within B2C Commerce. The resulting document is then sent to the social channel the order
      was created in.
      
      
      
      
      The method returns as soon as the event is queued. It does not wait for processing and does not report whether
      delivery succeeded.
      
      
      
      
      The method must not be called inside a transaction. Commit the order changes first, so that the asynchronous
      processing never reads uncommitted data.


    **Parameters:**
    - orderNo - the number of the order that changed

    **Throws:**
    - IllegalArgumentException - if `orderNo` is null, empty or longer than 50 characters
    - IllegalStateException - if a transaction is active, if there is no site context, or if the OMS integration              is not active for the site (the `sfcc.app.oms.order.\*` hooks are not registered)


---

### failOrder(Order)
- ~~static failOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)~~
  - : 
      
      This method fails an unplaced order and is usually called if payment could not be authorized. The specified Order
      must be in status CREATED, and will be set to status FAILED.
      
      
      
      
      Inventory transactions and coupon redemptions associated with the Order will be rolled back.
      
      
      
      
      If the order is failed in the same session in which it was created, the basket will be reopened such that it can
      be used for a subsequent order.


    **Parameters:**
    - order - the order to be placed

    **Returns:**
    - Status 'OK' or 'ERROR' with an error message

    **Deprecated:**
**warning:** Please use [failOrder(Order, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean) instead.

---

### failOrder(Order, Boolean)
- static failOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), reopenBasketIfPossible: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      This method fails an unplaced order and is usually called if payment could not be authorized. The specified Order
      must be in status CREATED, and will be set to status FAILED.
      
      
      
      
      Inventory transactions and coupon redemptions associated with the Order will be rolled back.
      
      
      
      
      This method does not alter shipments. Note that [createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) removes empty shipments
      before creating the order, so a reopened basket might be missing shipments that existed before. If the removed
      shipment was the default ("me"), the fallback default is the shipment with the lowest ID. See
      [LineItemCtnr.getDefaultShipment()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getdefaultshipment) and [Shipment.isDefault()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#isdefault).
      
      
      
      
      A basket can only be reopened if no other basket for the customer exists at the moment of the call to
      `failOrder`, since a customer is limited to 1 storefront basket at a time. If, after order creation, a
      call was made to [BasketMgr.getCurrentOrNewBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket) or pipelet GetBasket with parameter Create=true, then
      a new basket has been created, and `failOrder` cannot reopen the basket the order was created with. If
      a basket is reopened, it always masks sensitive information (e.g., credit card number), because during order
      creation, basket payment information is permanently masked.
      
      
      
      
      
      If the order isn't in status CREATED, the method returns a Status 'ERROR' and the transaction stays usable. If
      failing the order throws an internal exception while the order is changed, the method returns a Status 'ERROR'
      with a generic message, and the current transaction has already been marked as rollback only; changes made
      earlier in the same transaction can't be committed anymore.


    **Parameters:**
    - order - the order to be placed
    - reopenBasketIfPossible - reopen the basket if it still exists and limit for number of baskets is not reached

    **Returns:**
    - Status 'OK' or 'ERROR' with an error message. Status detail basket contains the reopened basket, if it
              has been reopened successfully.



---

### getOrder(String)
- static getOrder(orderNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
  - : 
      
      Returns the order with the specified order number. Order access in the storefront can be limited; see
      the class description. Use [getOrder(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#getorderstring-string) instead for secure access in a storefront session.
      
      
      
      
      If Limit Storefront Order Access site preference is enabled, this method throws an exception when an
      insecure access is attempted (refer to the conditions of insecure access in the description of OrderMgr
      class). Use [getOrder(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#getorderstring-string) instead.


    **Parameters:**
    - orderNumber - the order number of the order to retrieve

    **Returns:**
    - Order for the specified order number

    **Throws:**
    - SecurityException - thrown when the Limit Storefront Order Access preference is enabled and the order is insecurely accessed

    **See Also:**
    - [getOrder(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#getorderstring-string)


---

### getOrder(String, String)
- static getOrder(orderNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), orderToken: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
  - : 
      
      Resolves an order using the orderNumber and orderToken.
      
      
      
      
      The order token is generated during order creation in a secure way that is designed to reduce the
      possibility of unauthorized access. You can retrieve the token via ([Order.getOrderToken()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getordertoken).
      
      
      
      
      This version of the getOrder method doesn’t return an exception when the Limit Storefront Order
      Access site preference is enabled. Best security practice is to always enable this preference, and to use
      this method when appropriate.
      
      
      
      
      You should always use this method in the following cases.
      
      - Integration use cases (such as asynchronous payment processing)
      - When resolving orders from links (for example, order confirmation)
      - Storefront use cases


    **Parameters:**
    - orderNumber - the order number of the order to retrieve
    - orderToken - the order token of the order to retrieve

    **Returns:**
    - Order for the specified order number. null is returned if order is not found by number or token
              doesn’t correspond to the order found



---

### placeOrder(Order)
- static placeOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      This method places an order and is usually called after payment has been authorized. The specified order must be
      in status CREATED, and will be set to status NEW.
      
      
      
      
      If the order contains product or gift certificate line items associated with product list items, records of the
      purchase of the product list items will be made. For example, if the basket contains an item added from a gift
      registry, the purchase history of the respective gift registry item is updated.
      
      
      
      
      The order will count toward product and customer active data.
      
      
      
      
      Placing an order leads to the generation of shipment numbers for all shipments and the invoice number of the
      order. See [Shipment.getShipmentNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshipmentno) and [Order.getInvoiceNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoiceno). This is done
      using sequences.


    **Parameters:**
    - order - the order to be placed

    **Returns:**
    - Status 'OK' or 'ERROR' with an error message


---

### processOrders(Function, String, Object...)
- static processOrders(processFunction: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : 
      
      Executes a user-definable function on a set of orders. This method is intended to be used in batch processes and
      jobs, because it allows efficient processing of large result sets (which might take a while to process). It is
      not intended for storefront requests or other use cases that need a short, predictable response time; use
      [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object) for those. First, a search with the given parameters is
      executed. Then the given function is executed once for each order of the search result. The order is handed
      over as the only parameter to this function.
      
      
      
      
      Unlike [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object), this method doesn't return the search result
      synchronously, and the function is not called for the first order immediately. Note the following:
      
      
      
      - The time until the first order is processed is not predictable and can range from seconds to many minutes,  depending on more than the number of orders. The method waits for the search only up to a platform-defined time  limit, which is 30 minutes by default.
      - If the search can't be completed within that limit, the platform logs an error and doesn't process any  orders. No exception is thrown, so the method call can complete without processing any orders.
      - The set of orders to process is determined when the query is executed. Orders created afterwards, or that  only start or stop matching the query afterward, are not added or removed. Orders that are not yet visible to  order search (see the class description) may not be processed. Each order is loaded when its turn comes, so the  function sees its current state; orders that no longer exist are skipped. Because an order may have changed  since the query was executed, it is recommended to check within the function that the order still meets the  criteria of the query before processing it.
      - The query syntax is the same as for [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object), except that the limit  of 1000 orders doesn't apply.
      
      
      
      This method doesn't accept a sort expression, so it processes orders in an undefined sequence.
      
      
      
      
      The search can be configured using a simple query language, which provides most common filter and operator
      functionality. The callback function will be supplied with a single argument of type 'Order'. When the function
      defines additional arguments, they will be undefined when called. When the method doesn't define any argument, it
      will be called anyway. Error during execution of the callback will be logged, and execution will continue with
      the next element from the result set. This method can be used as in this example (which counts the number of
      orders):
      
      
      
      
      
      
      ```
              var count=0;
              function callback(order: Order)
              {
                  count++;
                  dw.system.Logger.debug("order found: "+order.documentNo)
              }
             OrderMgr.processOrders(callback, "buyerno=1");
             dw.system.Logger.debug("found "+count+" orders for buyerno 1");
      ```


    **Parameters:**
    - processFunction - the function to execute for each order
    - queryString - the query string to use when searching for an order.
    - args - the query string arguments.


---

### queryOrder(String, Object...)
- ~~static queryOrder(queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)~~
  - : 
      
      Searches for a single order instance. Order access in the storefront can be limited; see the class description.
      
      
      
      
      The search can be configured using a simple query language, which provides most common filter and operator
      functionality.
      
      
      
      
      The identifier for an **attribute** to use in a query condition is always the ID of the attribute as defined
      in the type definition. For custom-defined attributes, the prefix 'custom' is required in the search term (e.g.
      `custom.color = {1}`), while for system attributes no prefix is used (e.g. `name = {4}`).
      
      
      
      
      Supported attribute value **types** with sample expression values:
      
      - _String_`'String', 'Str*', 'Strin?'`
      - _Integer_`1, 3E4`
      - _Number_`1.0, 3.99E5`
      - _Date_`yyyy-MM-dd e.g. 2007-05-31 (Default TimeZone = UTC)`
      - _DateTime_`yyyy-MM-dd'T'hh:mm:ss+Z e.g. 2007-05-31T00:00+Z (Z TimeZone = UTC) or 2007-05-31T00:00:00`
      - _Boolean_`true, false`
      - _Email_`'search@demandware.com', '*@demandware.com'`
      - _Set of String_`'String', 'Str*', 'Strin?'`
      - _Set of Integer_`1, 3E4`
      - _Set of Number_`1.0, 3.99E5`
      - _Enum of String_`'String', 'Str*', 'Strin?'`
      - _Enum of Integer_`1, 3E4`
      
      
      
      
      
      The following types of attributes are not queryable:
      
      - _Image_
      - _HTML_
      - _Text_
      - _Quantity_
      - _Password_
      
      
      
      
      
      Note that some system attributes are not queryable by default, regardless of the actual value type code.
      
      
      
      
      The following **operators** are supported in a condition:
      
      - `=`Equals - All types; supports NULL value (`thumbnail = NULL`)
      - `!=`Not equals - All types; supports NULL value (`thumbnail != NULL`)
      - `<`Less than - Integer, Number, and Date types only
      - `>`Greater than - Integer, Number, and Date types only
      - `<=`Less or equals than - Integer, Number, and Date types only
      - `>=`Greater or equals than - Integer, Number, and Date types only
      - `LIKE`Like - String types and Email only; use if leading or trailing wildcards will be used to  support substring search (e.g. `custom.country LIKE 'US*'`)
      - `ILIKE`Caseindependent Like - String types and Email only; use to support case-insensitive  queries (e.g. `custom.country ILIKE 'usa'`); also supports wildcards for substring matching
      
      
      
      
      
      Conditions can be combined using logical expressions 'AND', 'OR', and 'NOT', and nested using parentheses, e.g.
      `gender = {1} AND (age >= {2} OR (NOT profession LIKE {3}))`.
      
      
      
      
      The query language provides a placeholder syntax to pass objects as additional search parameters. Each passed
      object is related to a placeholder in the query string. The placeholder must be an Integer that is surrounded by
      braces. The first Integer value must be '0', the second '1', and so on, e.g.
      `querySystemObjects("sample", "age = {0} or creationDate >= {1}", 18, date)`
      
      
      
      
      If there is more than one object matching the specified query criteria, the result is not deterministic. In order
      to retrieve a single object from a sorted result set, it is recommended to use the following code:
      `queryOrders("", "custom.myAttr asc", null).first()`. The method `first()` returns only the
      next element and closes the iterator. **
       
      
       
      
       **This method is deprecated and will be removed in a future release.**
      One of the following methods should be used instead:
      [searchOrder(String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchorderstring-object), [searchOrders(Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersmap-string), and
      [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object) to search for orders and
      [processOrders(Function, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#processordersfunction-string-object) to search for and process orders in jobs.


    **Parameters:**
    - queryString - the query string that is used to locate the order.
    - args - one or more arguments to apply.

    **Returns:**
    - the order that was found when executing the `queryString`.

    **Deprecated:**
**warning:** Please use [searchOrder(String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchorderstring-object) instead.

---

### queryOrders(Map, String)
- ~~static queryOrders(queryAttributes: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md), sortString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)~~
  - : 
      
      Searches for order instances. Order access in the storefront can be limited; see the class description.
      
      
      
      
      The search can be configured with a map, which converts key-value pairs into a query expression. The key-value
      pairs are turned into a sequence of '=' or 'like' conditions, which are combined with AND statements. When
      implementing order history functionality, don't use the search or query methods in this class. Instead, use
      [OrderHistory.getOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordersstring-string-object).
      
      
      
      
      Example:
      
      
      
      
      A map with the key/value pairs: _'name'/'tom\*', 'age'/66_ will be converted as follows:
      `"name like 'tom*' and age = 66"`
      
      
      
      
      The identifier for an **attribute** to use in a query condition is always the ID of the attribute as defined
      in the type definition. For custom-defined attributes, the prefix 'custom' is required in the search term (e.g.
      `custom.color = {1}`), while for system attributes no prefix is used (e.g. `name = {4}`).
      
      
      
      
      Supported attribute value **types** with sample expression values:
      
      - _String_`'String', 'Str*', 'Strin?'`
      - _Integer_`1, 3E4`
      - _Number_`1.0, 3.99E5`
      - _Date_`yyyy-MM-dd e.g. 2007-05-31 (Default TimeZone = UTC)`
      - _DateTime_`yyyy-MM-dd'T'hh:mm:ss+Z e.g. 2007-05-31T00:00+Z (Z TimeZone = UTC) or 2007-05-31T00:00:00`
      - _Boolean_`true, false`
      - _Email_`'search@demandware.com', '*@demandware.com'`
      - _Set of String_`'String', 'Str*', 'Strin?'`
      - _Set of Integer_`1, 3E4`
      - _Set of Number_`1.0, 3.99E5`
      - _Enum of String_`'String', 'Str*', 'Strin?'`
      - _Enum of Integer_`1, 3E4`
      
      
      
      
      
      The following types of attributes are not queryable:
      
      - _Image_
      - _HTML_
      - _Text_
      - _Quantity_
      - _Password_
      
      
      
      
      
      Note that some system attributes are not queryable by default, regardless of the actual value type code.
      
      
      
      
      The **sorting** parameter is optional and may contain a comma-separated list of attribute names to sort by.
      Each sort attribute name may be followed by an optional sort direction specifier ('asc' | 'desc'). The default
      sorting direction is ascending, if no direction was specified.
      
      
      
      
      Example: `age desc, name`
      
      
      
      
      Please note that specifying a localized custom attribute as the sorting attribute is currently not supported.
      
      
      
      
      It is strongly recommended to call the `[SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)` on the returned
      SeekableIterator if not all of its elements are being retrieved. This will ensure the proper cleanup of system
      resources.
      
      
      
      
      **This method is deprecated and will be removed in a future release.**
      One of the following methods should be used instead:
      [searchOrder(String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchorderstring-object), [searchOrders(Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersmap-string), and
      [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object) to search for orders and
      [processOrders(Function, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#processordersfunction-string-object) to search for and process orders in jobs.


    **Parameters:**
    - queryAttributes - a set of key-value pairs that define the query.
    - sortString - an optional sorting, or null if no sorting is necessary.

    **Returns:**
    - SeekableIterator containing the result set of the query.

    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)

    **Deprecated:**
**warning:** Please use [searchOrders(Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersmap-string) instead.

---

### queryOrders(String, String, Object...)
- ~~static queryOrders(queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), sortString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)~~
  - : 
      
      Searches for order instances. Order access in the storefront can be limited; see the class description.
      
      
      
      
      The search can be configured using a simple query language, which provides most common filter and operator
      functionality. When implementing order history functionality, don't use the search or query methods in this
      class. Instead, use [OrderHistory.getOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordersstring-string-object).
      
      
      
      
      The identifier for an **attribute** to use in a query condition is always the ID of the attribute as defined
      in the type definition. For custom-defined attributes, the prefix 'custom' is required in the search term (e.g.
      `custom.color = {1}`), while for system attributes no prefix is used (e.g. `name = {4}`).
      
      
      
      
      Supported attribute value **types** with sample expression values:
      
      - _String_`'String', 'Str*', 'Strin?'`
      - _Integer_`1, 3E4`
      - _Number_`1.0, 3.99E5`
      - _Date_`yyyy-MM-dd e.g. 2007-05-31 (Default TimeZone = UTC)`
      - _DateTime_`yyyy-MM-dd'T'hh:mm:ss+Z e.g. 2007-05-31T00:00+Z (Z TimeZone = UTC) or 2007-05-31T00:00:00`
      - _Boolean_`true, false`
      - _Email_`'search@demandware.com', '*@demandware.com'`
      - _Set of String_`'String', 'Str*', 'Strin?'`
      - _Set of Integer_`1, 3E4`
      - _Set of Number_`1.0, 3.99E5`
      - _Enum of String_`'String', 'Str*', 'Strin?'`
      - _Enum of Integer_`1, 3E4`
      
      
      
      
      
      The following types of attributes are not queryable:
      
      - _Image_
      - _HTML_
      - _Text_
      - _Quantity_
      - _Password_
      
      
      
      
      
      Note that some system attributes are not queryable by default, regardless of the actual value type code.
      
      
      
      
      The following **operators** are supported in a condition:
      
      - `=`Equals - All types; supports NULL value (`thumbnail = NULL`)
      - `!=`Not equals - All types; supports NULL value (`thumbnail != NULL`)
      - `<`Less than - Integer, Number, and Date types only
      - `>`Greater than - Integer, Number, and Date types only
      - `<=`Less or equals than - Integer, Number, and Date types only
      - `>=`Greater or equals than - Integer, Number, and Date types only
      - `LIKE`Like - String types and Email only; use if leading or trailing wildcards will be used to  support substring search (e.g. `custom.country LIKE 'US*'`)
      - `ILIKE`Caseindependent Like - String types and Email only; use to support case-insensitive  queries (e.g. `custom.country ILIKE 'usa'`); also supports wildcards for substring matching
      
      
      
      
      
      Conditions can be combined using logical expressions 'AND', 'OR', and 'NOT', and nested using parentheses, e.g.
      `gender = {1} AND (age >= {2} OR (NOT profession LIKE {3}))`.
      
      
      
      
      The query language provides a placeholder syntax to pass objects as additional search parameters. Each passed
      object is related to a placeholder in the query string. The placeholder must be an Integer that is surrounded by
      braces. The first Integer value must be '0', the second '1', and so on, e.g.
      `querySystemObjects("sample", "age = {0} or creationDate >= {1}", 18, date)`
      
      
      
      
      The **sorting** parameter is optional and may contain a comma-separated list of attribute names to sort by.
      Each sort attribute name may be followed by an optional sort direction specifier ('asc' | 'desc'). The default
      sorting direction is ascending, if no direction was specified.
      
      
      
      
      Example: `age desc, name`
      
      
      
      
      Please note that specifying a localized custom attribute as the sorting attribute is currently not supported.
      
      
      
      
      Sometimes it is desired to get all instances of a specified type with a special sorting condition. This can be
      easily done by providing the 'type' of the custom object and the 'sortString' in combination with an empty
      'queryString', e.g. `queryOrders("sample", "", "custom.myAttr asc")`.
      
      
      
      
      It is strongly recommended to call `[SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)` on the returned
      SeekableIterator if not all of its elements are being retrieved. This will ensure the proper cleanup of system
      resources.
      
      
      
      
      **This method is deprecated and will be removed in a future release.**
      One of the following methods should be used instead:
      [searchOrder(String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchorderstring-object), [searchOrders(Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersmap-string), and
      [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object) to search for orders, and
      [processOrders(Function, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#processordersfunction-string-object) to search for and process orders in jobs.


    **Parameters:**
    - queryString - the actual query.
    - sortString - an optional sorting, or null if no sorting is necessary.
    - args - one or more arguments for the query string.

    **Returns:**
    - SeekableIterator containing the result set of the query.

    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)

    **Deprecated:**
**warning:** Please use [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object) instead.

---

### searchOrder(String, Object...)
- static searchOrder(queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
  - : 
      
      Searches for a single order instance. Order access in the storefront can be limited; see the class description.
      
      
      
      
      The search can be configured using a simple query language, which provides most common filter and operator
      functionality.
      
      
      
      
      The supported attribute identifiers (system attributes, custom attributes, and path expressions such as
      `paymentInstruments.paymentMethodId = {0}`) are the same as for
      [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object); see that method for the complete list.
      
      
      
      
      Supported attribute value **types** with sample expression values:
      
      - _String_`'String', 'Str*', 'Strin?'`
      - _Integer_`1, 3E4`
      - _Number_`1.0, 3.99E5`
      - _Date_`yyyy-MM-dd e.g. 2007-05-31 (Default TimeZone = UTC)`
      - _DateTime_`yyyy-MM-dd'T'hh:mm:ss+Z e.g. 2007-05-31T00:00+Z (Z TimeZone = UTC) or 2007-05-31T00:00:00`
      - _Boolean_`true, false`
      - _Email_`'search@demandware.com', '*@demandware.com'`
      - _Set of String_`'String', 'Str*', 'Strin?'`
      - _Set of Integer_`1, 3E4`
      - _Set of Number_`1.0, 3.99E5`
      - _Enum of String_`'String', 'Str*', 'Strin?'`
      - _Enum of Integer_`1, 3E4`
      
      
      
      
      
      The following types of attributes are not queryable:
      
      - _Image_
      - _HTML_
      - _Text_
      - _Quantity_
      - _Password_
      
      
      
      
      
      Note that some system attributes are not queryable by default, regardless of the actual value type code.
      
      
      
      
      The following **operators** are supported in a condition:
      
      - `=`Equals - All types; supports NULL value (`thumbnail = NULL`)
      - `!=`Not equals - All types; supports NULL value (`thumbnail != NULL`)
      - `<`Less than - Integer, Number, and Date types only
      - `>`Greater than - Integer, Number, and Date types only
      - `<=`Less or equals than - Integer, Number, and Date types only
      - `>=`Greater or equals than - Integer, Number, and Date types only
      - `LIKE`Like - String types and Email only; use if leading or trailing wildcards will be used to  support substring search (e.g. `custom.country LIKE 'US*'`)
      - `ILIKE`Caseindependent Like - String types and Email only; use to support case-insensitive  queries (e.g. `custom.country ILIKE 'usa'`), also supports wildcards for substring matching
      
      
      
      
      
      Conditions can be combined using logical expressions 'AND', 'OR', and 'NOT', and nested using parentheses, e.g.
      `gender = {1} AND (age >= {2} OR (NOT profession LIKE {3}))`.
      
      
      
      
      The query language provides a placeholder syntax to pass objects as additional search parameters. Each passed
      object is related to a placeholder in the query string. The placeholder must be an Integer that is surrounded by
      braces. The first Integer value must be '0', the second '1', and so on, e.g.
      `querySystemObjects("sample", "age = {0} or creationDate >= {1}", 18, date)`.
      
      
      
      
      If there is more than one object matching the specified query criteria, the result is not deterministic. In order
      to retrieve a single object from a sorted result set, it is recommended to use the following code:
      `queryOrders("", "custom.myAttr asc", null).first()`. The method `first()` returns only the
      next element and closes the iterator.
      
      
      
      
      If the order search API is configured to use the new Search Service, these differences apply:
      
      - Search may match and return documents with missing (NULL) values in search fields, depending on  how the query is structured, potentially leading to broader result sets. For example, a query like  `custom.searchField != "some value"`also returns documents where `custom.searchField`is NULL — whereas in relational databases, such documents are excluded.
      - Wildcards are filtered from the query (\*, %, +) and replaced by spaces
      - LIKE and ILIKE queries are executed as fulltext queries (working on whole words), not as substring  searches
      - LIKE queries are always case-insensitive
      - Using logical operators may change the execution of LIKE/ILIKE clauses to exact string comparison, depending  on how they are combined
      - Using logical operators may result in degraded performance, depending on how they are combined
           
      
      
      
      
      Order search index updates are asynchronous, triggered only by committing changes to the underlying system.


    **Parameters:**
    - queryString - the query string that is used to locate the order.
    - args - one or more arguments to apply.

    **Returns:**
    - the order that was found when executing the `queryString`.


---

### searchOrders(Map, String)
- static searchOrders(queryAttributes: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md), sortString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : 
      
      Searches for order instances. Order access in the storefront can be limited; see the class description.
      
      
      
      
      The search can be configured with a map, which converts key-value pairs into a query expression. The key-value
      pairs are turned into a sequence of '=' or 'like' conditions, which are combined with AND statements.
      
      
      
      
      Example:
      
      
      
      
      A map with the key/value pairs: _'name'/'tom\*', 'age'/66_ will be converted as follows:
      `"name like 'tom*' and age = 66"` Note that wildcards are not supported by Search Service.
      
      
      
      
      The keys of the map are attribute identifiers. The supported identifiers (system attributes such as
      `orderNo`, custom attributes such as `custom.color`, and path expressions such as
      `paymentInstruments.paymentMethodId`) are the same as for
      [searchOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#searchordersstring-string-object); see that method for the complete list.
      
      
      
      
      Supported attribute value **types** with sample expression values:
      
      - _String_`'String', 'Str*', 'Strin?'`
      - _Integer_`1, 3E4`
      - _Number_`1.0, 3.99E5`
      - _Date_`yyyy-MM-dd e.g. 2007-05-31 (Default TimeZone = UTC)`
      - _DateTime_`yyyy-MM-dd'T'hh:mm:ss+Z e.g. 2007-05-31T00:00+Z (Z TimeZone = UTC) or 2007-05-31T00:00:00`
      - _Boolean_`true, false`
      - _Email_`'search@demandware.com', '*@demandware.com'`
      - _Set of String_`'String', 'Str*', 'Strin?'`
      - _Set of Integer_`1, 3E4`
      - _Set of Number_`1.0, 3.99E5`
      - _Enum of String_`'String', 'Str*', 'Strin?'`
      - _Enum of Integer_`1, 3E4`
      
      
      
      
      
      The following types of attributes are not queryable:
      
      - _Image_
      - _HTML_
      - _Text_
      - _Quantity_
      - _Password_
      
      
      
      
      
      Note that some system attributes are not queryable by default, regardless of the actual value type code.
      
      
      
      
      The **sorting** parameter is optional and may contain a comma-separated list of attribute names to sort by.
      Each sort attribute name may be followed by an optional sort direction specifier ('asc' | 'desc'). The default
      sorting direction is ascending, if no direction was specified.
      
      
      
      
      Example: `age desc, name`
      
      
      
      
      Please note that specifying a localized custom attribute as the sorting attribute is currently not supported.
      
      
      
      
      It is strongly recommended to call `[SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)` on the returned
      SeekableIterator if not all of its elements are being retrieved. This will ensure the proper cleanup of system
      resources.
      
      
      
      
      If the order search API is configured to use the new Search Service, these differences apply:
      
      - Search may match and return documents with missing (NULL) values in search fields, depending on  how the query is structured, potentially leading to broader result sets. For example, a query like  `custom.searchField != "some value"`also returns documents where `custom.searchField`is NULL — whereas in relational databases, such documents are excluded.
      - Wildcards are filtered from the query (\*, %, +) and replaced by spaces
      - LIKE and ILIKE queries are executed as fulltext queries (working on whole words), not as substring  searches
      - LIKE queries are always case-insensitive
      - Using logical operators may change the execution of LIKE/ILIKE clauses to exact string comparison, depending  on how they are combined
      - Using logical operators may result in degraded performance, depending on how they are combined
      - The result is limited to a maximum of 1000 orders
      
      
      
      
      
      Order search index updates are asynchronous, triggered only by committing changes to the underlying system.


    **Parameters:**
    - queryAttributes - a set of key-value pairs that define the query.
    - sortString - an optional sorting or null if no sorting is necessary.

    **Returns:**
    - SeekableIterator containing the result set of the query.

    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)


---

### searchOrders(String, String, Object...)
- static searchOrders(queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), sortString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : 
      
      Searches for order instances. Order access in the storefront can be limited; see the class description.
      
      
      
      
      The search can be configured using a simple query language, which provides most common filter and operator
      functionality. When implementing order history functionality, don't use the search or query methods in this
      class. Instead, use [OrderHistory.getOrders(String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.OrderHistory.md#getordersstring-string-object).
      
      
      
      
      The identifier for an **attribute** to use in a query condition is one of the following:
      
      - **System attribute of the order**: the ID of the attribute as defined in the type definition, without a  prefix (for example, `orderNo = {0}`). If the order search API is configured to use the new Search  Service, only the system attributes listed below are supported.
      - **Custom attribute of the order**: the ID of the custom attribute with the prefix `custom.`(for example, `custom.color = {0}`). With the Search Service, the custom attribute must be queryable  and must not be localizable.
      - **Path expression**: an attribute of an object related to the order, written as  `<relation>.<attribute>`(for example,  `paymentInstruments.paymentMethodId = {0}`).  Path expressions don't come from the type definition of the order. Only the path expressions listed below  are supported, and they require the order search API to be configured to use the new Search Service. Path  expressions are matched case-insensitively, while the IDs of system attributes are case-sensitive (for example,  `orderno`is rejected). A path expression that is not listed below is rejected with an  error (for example, `Attribute 'paymentInstruments.xyz' is not defined for object type 'Order'`).
      
      
      
      
      
      System attributes supported by the Search Service:
      
      - `affiliatePartnerID`
      - `affiliatePartnerName`
      - `businessType`
      - `channelType`
      - `confirmationStatus`
      - `createdBy`
      - `creationDate`
      - `currencyCode`
      - `customerEmail`
      - `customerLocaleID`
      - `customerName`
      - `customerNo`
      - `exportAfter`
      - `exportStatus`
      - `externalOrderNo`
      - `externalOrderStatus`
      - `lastModified`
      - `orderNo`
      - `originalOrderNo`
      - `paymentStatus`
      - `replacedOrderNo`
      - `replacementOrderNo`
      - `shippingStatus`
      - `status`
      
      
      
      
      
      Supported path expressions (the attribute value type is derived from the value you pass in the query; the
      operators `=` and `!=` also support NULL, for example,
      `couponLineItems.couponCode != NULL`):
      
      - `paymentInstruments.paymentMethodId`
      - `paymentInstruments.creditCardType`
      - `couponLineItems.couponCode`
      - `couponLineItems.couponId`
      - `productItems.productId`
      - `shipments.shippingMethodId`
      - `billingAddress.<attribute>`and `shippingAddresses.<attribute>`(note the  singular `billingAddress`and the plural `shippingAddresses`), for example,  `billingAddress.lastName = {0} AND shippingAddresses.city = {1}`, where  `<attribute>`is one of:  
        - `address1`
        - `address2`
        - `city`
        - `companyName`
        - `countryCode`
        - `firstName`
        - `jobTitle`
        - `lastName`
        - `phone`
        - `postalCode`
        - `postBox`
        - `salutation`
        - `secondName`
        - `stateCode`
        - `suffix`
        - `suite`
        - `title`
      
      
      
      
      
      
      Sorting by a path expression whose relation is `productItems` or `shipments` is not
      supported.
      
      
      
      
      Supported attribute value **types** with sample expression values:
      
      - _String_`'String', 'Str*', 'Strin?'`
      - _Integer_`1, 3E4`
      - _Number_`1.0, 3.99E5`
      - _Date_`yyyy-MM-dd e.g. 2007-05-31 (Default TimeZone = UTC)`
      - _DateTime_`yyyy-MM-dd'T'hh:mm:ss+Z e.g. 2007-05-31T00:00+Z (Z TimeZone = UTC) or 2007-05-31T00:00:00`
      - _Boolean_`true, false`
      - _Email_`'search@demandware.com', '*@demandware.com'`
      - _Set of String_`'String', 'Str*', 'Strin?'`
      - _Set of Integer_`1, 3E4`
      - _Set of Number_`1.0, 3.99E5`
      - _Enum of String_`'String', 'Str*', 'Strin?'`
      - _Enum of Integer_`1, 3E4`
      
      
      
      
      
      The following types of attributes are not queryable:
      
      - _Image_
      - _HTML_
      - _Text_
      - _Quantity_
      - _Password_
      
      
      
      
      
      Note that some system attributes are not queryable by default, regardless of the actual value type code.
      
      
      
      
      The following **operators** are supported in a condition:
      
      - `=`Equals - All types; supports NULL value (`thumbnail = NULL`)
      - `!=`Not equals - All types; supports NULL value (`thumbnail != NULL`)
      - `<`Less than - Integer, Number, and Date types only
      - `>`Greater than - Integer, Number, and Date types only
      - `<=`Less or equals than - Integer, Number, and Date types only
      - `>=`Greater or equals than - Integer, Number, and Date types only
      - `LIKE`Like - String types and Email only; use if leading or trailing wildcards will be used to  support substring search (e.g. `custom.country LIKE 'US*'`)
      - `ILIKE`Caseindependent Like - String types and Email only; use to support case-insensitive  queries (e.g. `custom.country ILIKE 'usa'`); also supports wildcards for substring matching
      
      Note that wildcards are not supported by Search Service.
      
      
      
      
      Conditions can be combined using logical expressions 'AND', 'OR', and 'NOT', and nested using parentheses, e.g.
      `gender = {1} AND (age >= {2} OR (NOT profession LIKE {3}))`.
      
      
      
      
      The query language provides a placeholder syntax to pass objects as additional search parameters. Each passed
      object is related to a placeholder in the query string. The placeholder must be an Integer that is surrounded by
      braces. The first Integer value must be '0', the second '1', and so on, e.g.
      `querySystemObjects("sample", "age = {0} or creationDate >= {1}", 18, date)`.
      
      
      
      
      The **sorting** parameter is optional and may contain a comma-separated list of attribute names to sort by.
      Each sort attribute name may be followed by an optional sort direction specifier ('asc' | 'desc'). The default
      sorting direction is ascending, if no direction was specified.
      
      
      
      
      Example: `age desc, name`
      
      
      
      
      Please note that specifying a localized custom attribute as the sorting attribute is currently not supported.
      
      
      
      
      Sometimes it is desired to get all instances of a specified type with a special sorting condition. This can be
      easily done by providing the 'type' of the custom object and the 'sortString' in combination with an empty
      'queryString', e.g. `queryOrders("sample", "", "custom.myAttr asc")`.
      
      
      
      
      It is strongly recommended to call `[SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)` on the returned
      SeekableIterator if not all of its elements are being retrieved. This will ensure the proper cleanup of system
      resources.
      
      
      
      
      If the order search API is configured to use the new Search Service, these differences apply:
      
      - Search may match and return documents with missing (NULL) values in search fields, depending on  how the query is structured, potentially leading to broader result sets. For example, a query like  `custom.searchField != "some value"`also returns documents where `custom.searchField`is NULL — whereas in relational databases, such documents are excluded.
      - Wildcards are filtered from the query (\*, %, +) and replaced by spaces
      - LIKE and ILIKE queries are executed as fulltext queries (working on whole words), not as substring  searches
      - LIKE queries are always case-insensitive
      - Using logical operators may change the execution of LIKE/ILIKE clauses to exact string comparison, depending  on how they are combined
      - Using logical operators may result in degraded performance, depending on how they are combined
      - The result is limited to a maximum of 1000 orders
      
      
      
      
      
      Order search index updates are asynchronous, triggered only by committing changes to the underlying system.


    **Parameters:**
    - queryString - the actual query.
    - sortString - an optional sorting or null if no sorting is necessary.
    - args - one or more arguments for the query string.

    **Returns:**
    - SeekableIterator containing the result set of the query.

    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)


---

### undoCancelOrder(Order)
- static undoCancelOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      This method is used to turn a CANCELLED order into an OPEN order.
      
      
      
      
      The specified order must be a cancelled order ([Order.ORDER_STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_cancelled)). The method will
      reserve inventory for all product line items, and create redemptions for all coupons. If successful, the status
      of the order will be changed to [Order.ORDER_STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_open). If the order contains product or gift
      certificate line items associated with product list items, records of the purchase of the product list items will
      be recreated.
      
      
      
      
      If the undoCancelOrder call fails, the transaction is marked as ‘rollback only’ – all changes in the associated
      transaction will no longer be committed.
      
      
      
      
      Possible error status codes are:
      
      - [OrderProcessStatusCodes.COUPON_INVALID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#coupon_invalid)- coupon is not active anymore or maximum amount of  redemptions is reached
      - [OrderProcessStatusCodes.ORDER_NOT_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#order_not_cancelled)- order is not in status  [Order.ORDER_STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_cancelled)
      - [OrderProcessStatusCodes.INVENTORY_RESERVATION_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#inventory_reservation_failed)- Inventory reservation for the order failed. In  cases when availability is too low then undoCancel or undoFail results in a reservation failure. This can be  avoided using the order site preferences to specifically allow overselling. See order site preferences under  "Constraints for Undoing Failed/Cancelled Orders".


    **Parameters:**
    - order - the order on which to undo the cancel [cancelOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#cancelorderorder)

    **Returns:**
    - Status 'OK' or 'ERROR' with one of the error codes described above


---

### undoFailOrder(Order)
- static undoFailOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      This method is used to turn a FAILED order into a CREATED order.
      
      
      
      
      The specified order must be a failed order ([Order.ORDER_STATUS_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_failed)). The method will reserve
      inventory for all product line items, and create redemptions for all coupons. If successful, the status of the
      order will be changed to [Order.ORDER_STATUS_CREATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_created).
      
      
      
      
      If the undoFailOrder call fails, the transaction is marked as ‘rollback only’ – all changes in the associated
      transaction will no longer be committed.
      
      
      
      
      Possible error status codes are:
      
      - [OrderProcessStatusCodes.COUPON_INVALID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#coupon_invalid)- coupon is not active anymore or maximum amount of  redemptions is reached
      - [OrderProcessStatusCodes.ORDER_NOT_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#order_not_failed)- order is not in status  [Order.ORDER_STATUS_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_failed)
      - [OrderProcessStatusCodes.INVENTORY_RESERVATION_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#inventory_reservation_failed)- Inventory reservation for the order failed. In  cases when availability is too low then undoCancel or undoFail results in a reservation failure. This can be  avoided using the order site preferences to specifically allow overselling. See order site preferences under  "Constraints for Undoing Failed/Cancelled Orders".


    **Parameters:**
    - order - the order on which to undo the fail [failOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder)

    **Returns:**
    - Status 'OK' or 'ERROR' with one of the error codes described above


---


