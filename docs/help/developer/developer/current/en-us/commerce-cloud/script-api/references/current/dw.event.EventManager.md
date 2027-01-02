---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 541f4f52a1f0f9f6151e70a73a48d38fb9687694427ca90fe8bea8c1e8cee69a
title: Class EventManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.event.EventManager.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47dd1ab30e1b01e6cba5065117db0df602ba43331c0afe7ac16a1fec337b526e
products:
  - B2C Commerce
---

# Class EventManager

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.event.EventManager](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventManager.md)

Sends custom events to the endpoints configured for them in the Business Manager Event Routing screen.


Custom events must be declared in a cartridge's package.json `"events"` array. For example:


```
{
    "events": [
        "com.example.checkout.abandoned",
        "com.example.checkout.payment_failed",
        "com.example.checkout.order_placed"
    ]
}
```



After events are declared, they may be configured in Business Manager and called from any cartridge.


Dispatch is fire-and-forget: events are normally delivered asynchronously, and transport failures may result in a
retry later. Attempting to send an event without a configured route is a no-op and silently ignored, while attempting
to use an undeclared event ID will result in an exception.




```
var EventManager = require('dw/event/EventManager');
var mgr = new EventManager();
mgr.sendEvent('com.example.checkout.abandoned', JSON.stringify({ basket: basketID }));
```



## Constructor Summary

| Constructor                     | Description |
| ------------------------------- | ----------- |
| [EventManager](#eventmanager)() |             |

## Method Summary

| Method                                                                                                                                   | Description                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [isEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventManager.md#isenabledstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                      | Reports whether firing the given event is enabled, so a caller can skip building a payload that would be  discarded. |
| [sendEvent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventManager.md#sendeventstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                 | Sends the specified event asynchronously.                                                                            |
| [sendEventOnCommit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventManager.md#sendeventoncommitstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sends the specified event when the current transaction commits.                                                      |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### EventManager()
- EventManager()
  - : 


---

## Method Details

### isEnabled(String)
- isEnabled(eventID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Reports whether firing the given event is enabled, so a caller can skip building a payload that would be
      discarded. Returns `true` only when the given event exists and has a configured endpoint. It returns
      `false` in all other cases.
      
      
      This is a point-in-time hint, not a delivery guarantee. Routing can change before a subsequent send, and this
      method does not validate a payload, check transaction state, or reserve queue or rate-limit capacity.


    **Parameters:**
    - eventID - the custom event ID to test.

    **Returns:**
    - `true` if this event maps to a route, false otherwise.


---

### sendEvent(String, String)
- sendEvent(eventID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sends the specified event asynchronously.
      
      
      If no routing is defined for the event, this does nothing.


    **Parameters:**
    - eventID - the declared custom event ID, must not be null.
    - message - the event payload, typically JSON; must not be null.

    **Throws:**
    - NullArgumentException - if `eventID` or `message` is `null`.
    - IllegalArgumentException - if the event is not a declared custom event, or the UTF-8 encoded payload exceeds          131,072 bytes (128 KiB).
    - EventRateLimitExceededException - if the send rate limit has been exceeded.
    - EventQueueFullException - if the event router queue is at capacity and the event was rejected.


---

### sendEventOnCommit(String, String)
- sendEventOnCommit(eventID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sends the specified event when the current transaction commits. An active transaction is required. If the
      transaction rolls back, the event is discarded.
      
      
      If no routing is defined for the event, the event is not sent.
      
      
      Rate-limit capacity is consumed when this method is called and is not restored if the transaction rolls back.


    **Parameters:**
    - eventID - the declared custom event ID, must not be null.
    - message - the event payload, typically JSON; must not be null.

    **Throws:**
    - IllegalStateException - if no transaction is active.
    - NullArgumentException - if `eventID` or `message` is `null`.
    - IllegalArgumentException - if the event is not a declared custom event, or the UTF-8 encoded payload exceeds          131,072 bytes (128 KiB).
    - EventRateLimitExceededException - if the send rate limit has been exceeded.
    - EventQueueFullException - if the event router queue is at capacity and the event was rejected.


---


