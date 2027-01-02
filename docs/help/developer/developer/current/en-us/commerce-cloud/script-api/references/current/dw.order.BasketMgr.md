---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d9ba348ee123851ae62beaf6713b2b86ff666fd98337c444a83beb7c0ae7860
title: Class BasketMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.BasketMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 216ce583e294182ce620b552f0325a95c05484e8175194a18aa3c34c935dcf82
products:
  - B2C Commerce
---

# Class BasketMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.BasketMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md)

Provides static helper methods for managing baskets.


## Property Summary

| Property                                                                              | Description                                                                                                                        |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| [baskets](#baskets): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`                            | <p>  Retrieve all open baskets for the logged in customer including the temporary baskets.                                         |
| [currentBasket](#currentbasket): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)`           | This method returns the current valid basket of the session customer or `null` if no current valid  basket exists.                 |
| [currentOrNewBasket](#currentornewbasket): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)` | <p>  This method returns the current valid basket of the session customer or creates a new one if no current valid  basket exists. |
| [storedBasket](#storedbasket): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)`             | <p>  This method returns the stored basket of the session customer or `null` if none is found.                                     |
| [temporaryBaskets](#temporarybaskets): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`          | Retrieve all open temporary baskets for the logged in customer.                                                                    |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                          | Description                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| static [createAgentBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createagentbasket)()                                           | Creates a new agent basket for the current session customer.                                                                       |
| static [createBasketFromOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))    | <p>  Creates a Basket from an existing Order for the purposes of changing an Order.                                                |
| static [createTemporaryBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createtemporarybasket)()                                   | Creates a new temporary basket for the current session customer.                                                                   |
| static [deleteBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#deletebasketbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md))                   | Remove a customer basket including a temporary basket.                                                                             |
| static [deleteTemporaryBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#deletetemporarybasketbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)) | Remove a customer temporary basket.                                                                                                |
| static [getBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getbasketstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                         | This method returns a valid basket of the session customer or `null` if none is found.                                             |
| static [getBaskets](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getbaskets)()                                                         | <p>  Retrieve all open baskets for the logged in customer including the temporary baskets.                                         |
| static [getCurrentBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket)()                                             | This method returns the current valid basket of the session customer or `null` if no current valid  basket exists.                 |
| static [getCurrentOrNewBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket)()                                   | <p>  This method returns the current valid basket of the session customer or creates a new one if no current valid  basket exists. |
| static [getStoredBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getstoredbasket)()                                               | <p>  This method returns the stored basket of the session customer or `null` if none is found.                                     |
| static [getTemporaryBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#gettemporarybasketstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))       | This method returns a valid temporary basket of the session customer or `null` if none is found.                                   |
| static [getTemporaryBaskets](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#gettemporarybaskets)()                                       | Retrieve all open temporary baskets for the logged in customer.                                                                    |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### baskets
- baskets: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : 
      
      Retrieve all open baskets for the logged in customer including the temporary baskets.
      
      
      
      
      Restricted to agent scenario use cases: The returned list contains all agent baskets created with
      [createAgentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createagentbasket) and the current storefront basket which can also be retrieved with
      [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket). This method will result in an exception if called by a user without permission
      Create\_Order\_On\_Behalf\_Of or if no customer is logged in the session.
      
      
      
      
      Please notice that baskets are invalidated after a certain amount of time and may not be returned anymore.



---

### currentBasket
- currentBasket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)`
  - : This method returns the current valid basket of the session customer or `null` if no current valid
      basket exists.
      
      
      The methods [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) and [getCurrentOrNewBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket) work based on the selected basket
      persistence, which can be configured in the Business Manager site preferences / baskets section. A basket is
      valid for the configured basket lifetime.
      
      
      
      
      In hybrid storefront scenarios _(Phased Launch sites that utilize SFRA/SiteGenesis for some part while also
       utilizing PWA Kit or other custom headless solution for another part of the same site)_, this method must
      **NOT** be used. Instead, retrieve baskets via `GET baskets/{basketId}` or
      `GET customers/{customerId}/baskets`. Do not use [getCurrentOrNewBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket) for basket creation
      in any scenario.
      
      
      
      
      The current basket, if one exists, is usually updated by the method. In particular the last-modified date is
      updated. **_No update is done when method [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) is used within a read-only hook
       implementation (such as a beforeGet or a modifyResponse hook)._** The lifetime of a basket can be extended
      in 2 ways:
      
      - The basket is modified in some way, e.g. a product is added resulting in the basket total being newly  calculated. This results in the basket lifetime being reset.
      - The basket has not been modified for 60 minutes, then using this method to access the basket will also reset  the basket lifetime.
      
      
      
      
      
      What happens when a customer logs in? Personal data held inside the basket such as addresses, email addresses and
      payment settings is associated with the customer to whom the basket belongs. If the basket being updated belongs
      to a different customer this data is removed. This happens when a guest customer that has a basket logs in and
      hence identifies as a registered customer. In this case the basket which was previously created by the guest
      customer gets transferred to the (now logged in) registered customer. Should the registered customer already have
      a basket, this basket is effectively invalidated, but made available using [getStoredBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getstoredbasket) allowing
      the script to merge content from it if desired.
      
      
      
      
      What happens when the session changes but the customer stays the same? Personal data is removed in this case as
      well, even though the customer doesn't log in and the basket owner doesn't change. When an existing basket of
      the customer is attached to a new session, the personal data listed below is removed from it. This typically
      happens when a guest shopper returns after the previous session has ended, for example after closing the browser
      or after a session timeout. Product line items that weren't added from a wish list, their quantities and the
      custom attributes of the basket are retained. The personal data isn't removed while the basket is referenced by
      the current session, or for a registered customer who is authenticated in the current session. Requests of the
      B2C Commerce APIs (OCAPI and SCAPI) don't remove the data if the basket already belongs to the customer of the
      request.
      
      
      
      
      Whether a new session finds the existing basket of the customer depends on the basket persistence setting in
      Business Manager. For a guest customer the basket is found only when basket persistence is set to _Baskets
       Persistent for All Customers_. For a registered customer who isn't (or is no longer) authenticated in the
      session, the basket is found with any setting except _Baskets Not Persistent_.
      
      
      
      
      What happens when a customer logs out or when the customer session times out? After the customer logs out, a
      basket belonging to the registered customer (now logged out) is stored (where applicable) and this method 
      returns `null`. Personal data is also cleared when the session times out for a guest customer.
      
      
      
      
      The following personal data is always cleared when a basket is attached to a customer or session as described
      above:
      
      - billing and shipping addresses
      - payment instruments
      - buyer email
      
      In addition, the following data is cleared in all cases except when the basket of a guest customer is
      transferred to a registered customer who logs in. In particular, it is cleared in the session change case
      described above:
      
      - product line items that were added from a wish list
      - shipping method
      - coupon line items
      - gift certificate line items that were added from a wish list
      
      Do not rely on a basket still holding addresses, payment instruments, the buyer email or coupons after the
      session has changed. Scripts that need this data, for example in a checkout, should check the basket after
      retrieving it and set the data again if it is missing.
      
      
      
      
      If the session currency no longer matches the basket currency, the basket currency should be updated with
      [Basket.updateCurrency()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#updatecurrency).
      
      
      
      
      Typical usage:
      
      
      ```
      var basket : Basket = BasketMgr.getCurrentBasket();
      if (basket) {
          // do something with basket
      }
      ```
      
      
      
      
      
      Constraints:
      
      - The method only accesses the basket for the session customer, an exception is thrown when the session  customer is `null`.
      - Method [getCurrentOrNewBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket)only creates a basket when method [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket)returns  `null`.



---

### currentOrNewBasket
- currentOrNewBasket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)`
  - : 
      
      This method returns the current valid basket of the session customer or creates a new one if no current valid
      basket exists. See [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) for more details.
      
      
      
      
      In hybrid storefront scenarios _(Phased Launch sites that utilize SFRA/SiteGenesis for some part while also
       utilizing PWA Kit or other custom headless solution for another part of the same site)_, this method must
      **NOT** be used. For these scenarios, create baskets via `POST baskets` REST calls.



---

### storedBasket
- storedBasket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)`
  - : 
      
      This method returns the stored basket of the session customer or `null` if none is found. A stored
      basket is returned in the following situation:
      
      1. During one visit, a customer-Q logs in and creates a basket-A by adding products to it.
      2. During a subsequent visit, a second basket-B is created for a guest customer who then logs in as   customer-Q.
      
      In this case, basket-B is reassigned to customer-Q and basket-A is accessible as the stored basket using this
      method. It is now possible to merge the information from the stored basket (basket-A) to the active basket
      (basket-B). If this method returns `null` in the previous scenario, verify that:
      
      1. The session handling between the two visits is correct - the first visit and second visit must be in   different sessions. Furthermore, the second session must contain both basket creations: as guest and the customer   login.
      2. The stored basket is not expired.
      3. Basket persistence settings are configured correctly in the Business Manager.
      
      
      
      
      
      A stored basket exists only if basket persistence is enabled in the Business Manager site preferences' baskets
      section; with session-only persistence this method always returns `null`. A basket is valid for the
      configured basket lifetime.
      
      
      
      
      **Typical usage:** Call this method immediately after customer authentication (login). If a stored basket
      exists, its line items and custom data can be merged into the active session basket, retrieved via
      [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket). A stored basket is only returned when the session holds a basket, typically the
      guest basket that login transfers to the customer, so [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) returns a basket to merge into.
      If the session holds no basket, this method returns `null` and the stored basket becomes the current
      basket instead, so there is nothing to merge.
      
      
      
      
      ```
      // Customer authentication (login) occurs
      var storedBasket : Basket = BasketMgr.getStoredBasket();
      if (storedBasket) {
          var currentBasket : Basket = BasketMgr.getCurrentBasket();
          // Merge data from storedBasket into currentBasket
      }
      ```
      
      
      An exhaustive example on how to use this method in the context of the Merge Basket functionality can be found
      here: [Merge Basket utility
      functions using Script API](https://gist.github.com/sf-thomas-loesche/3446c7d71a97e559bf1caee96ae56d9f)



---

### temporaryBaskets
- temporaryBaskets: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Retrieve all open temporary baskets for the logged in customer.
      
      
      Please notice that baskets are invalidated after a certain amount of time and may not be returned anymore.



---

## Method Details

### createAgentBasket()
- static createAgentBasket(): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : Creates a new agent basket for the current session customer.
      
      
      By default only 4 open agent baskets are allowed per customer. If this is exceeded a
      [CreateAgentBasketLimitExceededException](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CreateAgentBasketLimitExceededException.md) will be thrown.
      
      
      
      
      This method will result in an exception if called by a user without permission Create\_Order\_On\_Behalf\_Of or if no
      customer is logged in the session.


    **Returns:**
    - the newly created basket for the customer which is logged in

    **Throws:**
    - CreateAgentBasketLimitExceededException - indicates that no agent basket could be created because the agent              basket limit is already exceeded


---

### createBasketFromOrder(Order)
- static createBasketFromOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : 
      
      Creates a Basket from an existing Order for the purposes of changing an Order. When an Order is later created
      from the Basket, the original Order is changed to status [Order.ORDER_STATUS_REPLACED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_replaced). Restricted
      to agent scenario use cases.
      
      
      
      
      In case a storefront customer is using it the created storefront basket cannot be retrieved via
      
      - [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket)(ScriptAPI),
      - GET /baskets/<basketid>(REST APIs) or
      - DELETE /baskets/<basketid>(REST APIs) or
      - GetBasket (Pipelet) or
      - Basket-related CSC Operations from BM (these also use OCAPI REST API).
      
      Baskets containing an "orderNumberBeingEdited" are explicitly excluded from the list of baskets that can be
      retrieved. Responsible for this behavior (this kind of basket cannot be used as general purpose shopping baskets)
      - see [Basket.getOrderNoBeingEdited()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#getordernobeingedited) / [Basket.getOrderBeingEdited()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#getorderbeingedited).
      
      
      
      
      In case a Business Manager user is logged in into the session the basket will be marked as an agent basket. See
      [Basket.isAgentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#isagentbasket)&lt;/&gt;.
      
      
      
      
      Any inventory reservation associated with the order will be canceled either early when
      [Basket.reserveInventory()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventory) is called for the new basket or (later) when a new replacement order
      is created from the basket. Consider reserving the basket following its creation.
      
      
      
      
      The method only succeeds for an Order
      
      - without gift certificates,
      - status is not cancelled,
      - was not previously replaced and
      - was not previously exported.
      
      Failures are indicated by throwing an APIException of type CreateBasketFromOrderException which provides one of
      these errorCodes:
      
      - Code [OrderProcessStatusCodes.ORDER_CONTAINS_GC](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#order_contains_gc)- the Order contains a gift certificate and  cannot be replaced.
      - Code [OrderProcessStatusCodes.ORDER_ALREADY_REPLACED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#order_already_replaced)- the Order was already replaced.
      - Code [OrderProcessStatusCodes.ORDER_ALREADY_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#order_already_cancelled)- the Order was cancelled.
      - Code [OrderProcessStatusCodes.ORDER_ALREADY_EXPORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md#order_already_exported)- the Order has already been  exported.
      
      
      
      
      
      Usage:
      
      
      ```
      var order : Order; // known
      try
      {
        var basket : Basket = BasketMgr.createBasketFromOrder(order);
      }
      catch (e)
      {
        if (e instanceof APIException && e.type === 'CreateBasketFromOrderException')
        {
          // handle e.errorCode
        }
      }
      ```


    **Parameters:**
    - order - Order to create a Basket for

    **Returns:**
    - a new Basket

    **Throws:**
    - dw.order.CreateBasketFromOrderException - indicates the Order is in an invalid state.

    **See Also:**
    - [AgentUserMgr.loginAgentUser(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md#loginagentuserstring-string)
    - [AgentUserMgr.loginOnBehalfOfCustomer(Customer)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md#loginonbehalfofcustomercustomer)


---

### createTemporaryBasket()
- static createTemporaryBasket(): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : Creates a new temporary basket for the current session customer. Temporary baskets are separate from shopper
      storefront and agent baskets, and are intended for use to perform calculations or create an order without
      disturbing a shopper's open storefront basket. Temporary baskets are automatically deleted after a time duration
      of 15 minutes.
      
      
      By default only 4 open temporary baskets are allowed per customer. If this is exceeded a
      [CreateTemporaryBasketLimitExceededException](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.CreateTemporaryBasketLimitExceededException.md) will be thrown.


    **Returns:**
    - the newly created basket for the current session customer


---

### deleteBasket(Basket)
- static deleteBasket(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): void
  - : Remove a customer basket including a temporary basket.
      
      
      This method will result in an exception if called by a user without permission Create\_Order\_On\_Behalf\_Of or if no
      customer is logged in the session.


    **Parameters:**
    - basket - the basket to be removed

    **See Also:**
    - [AgentUserMgr.loginAgentUser(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md#loginagentuserstring-string)
    - [AgentUserMgr.loginOnBehalfOfCustomer(Customer)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AgentUserMgr.md#loginonbehalfofcustomercustomer)


---

### deleteTemporaryBasket(Basket)
- static deleteTemporaryBasket(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): void
  - : Remove a customer temporary basket.

    **Parameters:**
    - basket - the temporary basket to be removed


---

### getBasket(String)
- static getBasket(uuid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : This method returns a valid basket of the session customer or `null` if none is found. This method can
      also be used to get a temporary basket for the session customer.
      
      
      If the basket does not belong to the session customer, the method returns `null`.
      
      
      If the registered customer is not logged in, the method returns `null`.
      
      
      
      
      Restricted to agent scenario use cases: This method will result in an exception if called by a user without
      permission Create\_Order\_On\_Behalf\_Of or if no customer is logged in the session.
      
      
      The basket, if accessible, is usually updated in the same way as [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket).
      
      
      If the session currency no longer matches the basket currency, the basket currency should be updated with
      [Basket.updateCurrency()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#updatecurrency).


    **Parameters:**
    - uuid - the id of the requested basket.

    **Returns:**
    - the basket or `null`


---

### getBaskets()
- static getBaskets(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : 
      
      Retrieve all open baskets for the logged in customer including the temporary baskets.
      
      
      
      
      Restricted to agent scenario use cases: The returned list contains all agent baskets created with
      [createAgentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createagentbasket) and the current storefront basket which can also be retrieved with
      [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket). This method will result in an exception if called by a user without permission
      Create\_Order\_On\_Behalf\_Of or if no customer is logged in the session.
      
      
      
      
      Please notice that baskets are invalidated after a certain amount of time and may not be returned anymore.


    **Returns:**
    - all open baskets


---

### getCurrentBasket()
- static getCurrentBasket(): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : This method returns the current valid basket of the session customer or `null` if no current valid
      basket exists.
      
      
      The methods [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) and [getCurrentOrNewBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket) work based on the selected basket
      persistence, which can be configured in the Business Manager site preferences / baskets section. A basket is
      valid for the configured basket lifetime.
      
      
      
      
      In hybrid storefront scenarios _(Phased Launch sites that utilize SFRA/SiteGenesis for some part while also
       utilizing PWA Kit or other custom headless solution for another part of the same site)_, this method must
      **NOT** be used. Instead, retrieve baskets via `GET baskets/{basketId}` or
      `GET customers/{customerId}/baskets`. Do not use [getCurrentOrNewBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket) for basket creation
      in any scenario.
      
      
      
      
      The current basket, if one exists, is usually updated by the method. In particular the last-modified date is
      updated. **_No update is done when method [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) is used within a read-only hook
       implementation (such as a beforeGet or a modifyResponse hook)._** The lifetime of a basket can be extended
      in 2 ways:
      
      - The basket is modified in some way, e.g. a product is added resulting in the basket total being newly  calculated. This results in the basket lifetime being reset.
      - The basket has not been modified for 60 minutes, then using this method to access the basket will also reset  the basket lifetime.
      
      
      
      
      
      What happens when a customer logs in? Personal data held inside the basket such as addresses, email addresses and
      payment settings is associated with the customer to whom the basket belongs. If the basket being updated belongs
      to a different customer this data is removed. This happens when a guest customer that has a basket logs in and
      hence identifies as a registered customer. In this case the basket which was previously created by the guest
      customer gets transferred to the (now logged in) registered customer. Should the registered customer already have
      a basket, this basket is effectively invalidated, but made available using [getStoredBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getstoredbasket) allowing
      the script to merge content from it if desired.
      
      
      
      
      What happens when the session changes but the customer stays the same? Personal data is removed in this case as
      well, even though the customer doesn't log in and the basket owner doesn't change. When an existing basket of
      the customer is attached to a new session, the personal data listed below is removed from it. This typically
      happens when a guest shopper returns after the previous session has ended, for example after closing the browser
      or after a session timeout. Product line items that weren't added from a wish list, their quantities and the
      custom attributes of the basket are retained. The personal data isn't removed while the basket is referenced by
      the current session, or for a registered customer who is authenticated in the current session. Requests of the
      B2C Commerce APIs (OCAPI and SCAPI) don't remove the data if the basket already belongs to the customer of the
      request.
      
      
      
      
      Whether a new session finds the existing basket of the customer depends on the basket persistence setting in
      Business Manager. For a guest customer the basket is found only when basket persistence is set to _Baskets
       Persistent for All Customers_. For a registered customer who isn't (or is no longer) authenticated in the
      session, the basket is found with any setting except _Baskets Not Persistent_.
      
      
      
      
      What happens when a customer logs out or when the customer session times out? After the customer logs out, a
      basket belonging to the registered customer (now logged out) is stored (where applicable) and this method 
      returns `null`. Personal data is also cleared when the session times out for a guest customer.
      
      
      
      
      The following personal data is always cleared when a basket is attached to a customer or session as described
      above:
      
      - billing and shipping addresses
      - payment instruments
      - buyer email
      
      In addition, the following data is cleared in all cases except when the basket of a guest customer is
      transferred to a registered customer who logs in. In particular, it is cleared in the session change case
      described above:
      
      - product line items that were added from a wish list
      - shipping method
      - coupon line items
      - gift certificate line items that were added from a wish list
      
      Do not rely on a basket still holding addresses, payment instruments, the buyer email or coupons after the
      session has changed. Scripts that need this data, for example in a checkout, should check the basket after
      retrieving it and set the data again if it is missing.
      
      
      
      
      If the session currency no longer matches the basket currency, the basket currency should be updated with
      [Basket.updateCurrency()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#updatecurrency).
      
      
      
      
      Typical usage:
      
      
      ```
      var basket : Basket = BasketMgr.getCurrentBasket();
      if (basket) {
          // do something with basket
      }
      ```
      
      
      
      
      
      Constraints:
      
      - The method only accesses the basket for the session customer, an exception is thrown when the session  customer is `null`.
      - Method [getCurrentOrNewBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentornewbasket)only creates a basket when method [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket)returns  `null`.


    **Returns:**
    - the current basket or `null` if no valid current basket exists.


---

### getCurrentOrNewBasket()
- static getCurrentOrNewBasket(): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : 
      
      This method returns the current valid basket of the session customer or creates a new one if no current valid
      basket exists. See [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) for more details.
      
      
      
      
      In hybrid storefront scenarios _(Phased Launch sites that utilize SFRA/SiteGenesis for some part while also
       utilizing PWA Kit or other custom headless solution for another part of the same site)_, this method must
      **NOT** be used. For these scenarios, create baskets via `POST baskets` REST calls.


    **Returns:**
    - the basket, existing or newly created


---

### getStoredBasket()
- static getStoredBasket(): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : 
      
      This method returns the stored basket of the session customer or `null` if none is found. A stored
      basket is returned in the following situation:
      
      1. During one visit, a customer-Q logs in and creates a basket-A by adding products to it.
      2. During a subsequent visit, a second basket-B is created for a guest customer who then logs in as   customer-Q.
      
      In this case, basket-B is reassigned to customer-Q and basket-A is accessible as the stored basket using this
      method. It is now possible to merge the information from the stored basket (basket-A) to the active basket
      (basket-B). If this method returns `null` in the previous scenario, verify that:
      
      1. The session handling between the two visits is correct - the first visit and second visit must be in   different sessions. Furthermore, the second session must contain both basket creations: as guest and the customer   login.
      2. The stored basket is not expired.
      3. Basket persistence settings are configured correctly in the Business Manager.
      
      
      
      
      
      A stored basket exists only if basket persistence is enabled in the Business Manager site preferences' baskets
      section; with session-only persistence this method always returns `null`. A basket is valid for the
      configured basket lifetime.
      
      
      
      
      **Typical usage:** Call this method immediately after customer authentication (login). If a stored basket
      exists, its line items and custom data can be merged into the active session basket, retrieved via
      [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket). A stored basket is only returned when the session holds a basket, typically the
      guest basket that login transfers to the customer, so [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) returns a basket to merge into.
      If the session holds no basket, this method returns `null` and the stored basket becomes the current
      basket instead, so there is nothing to merge.
      
      
      
      
      ```
      // Customer authentication (login) occurs
      var storedBasket : Basket = BasketMgr.getStoredBasket();
      if (storedBasket) {
          var currentBasket : Basket = BasketMgr.getCurrentBasket();
          // Merge data from storedBasket into currentBasket
      }
      ```
      
      
      An exhaustive example on how to use this method in the context of the Merge Basket functionality can be found
      here: [Merge Basket utility
      functions using Script API](https://gist.github.com/sf-thomas-loesche/3446c7d71a97e559bf1caee96ae56d9f)


    **Returns:**
    - the stored basket or `null` if no valid stored basket exists.


---

### getTemporaryBasket(String)
- static getTemporaryBasket(uuid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : This method returns a valid temporary basket of the session customer or `null` if none is found.
      
      
      If the basket does not belong to the session customer, the method returns `null`.
      
      
      
      
      If the basket is not a temporary basket, the method returns `null`.
      
      
      
      
      The basket, if accessible, is usually updated in the same way as [getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket).
      
      
      If the session currency no longer matches the basket currency, the basket currency should be updated with
      [Basket.updateCurrency()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#updatecurrency).


    **Parameters:**
    - uuid - the id of the requested temporary basket.

    **Returns:**
    - the temporary basket or `null`


---

### getTemporaryBaskets()
- static getTemporaryBaskets(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Retrieve all open temporary baskets for the logged in customer.
      
      
      Please notice that baskets are invalidated after a certain amount of time and may not be returned anymore.


    **Returns:**
    - all open temporary baskets


---


