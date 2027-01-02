---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f0a31d11a836159dee65884b46b02e8644ec8fafd7285f1b229818834a14e04
title: Class OrderHooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.hooks.OrderHooks.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.OrderHooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8757eaa7c806ad9340310995a2715a9b8ad388caf1f10ef44b31472e9c0f55a1
products:
  - B2C Commerce
---

# Class OrderHooks

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.hooks.OrderHooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.OrderHooks.md)

This interface represents all script hooks that can be registered to customize the order logic. It contains the
extension points (hook names), and the functions that are called by each extension point. A function must be defined
inside a JavaScript source and must be exported. The script with the exported hook function must be located inside a
site cartridge. Inside the site cartridge a 'package.json' file with a 'hooks' entry must exist.


"hooks": "./hooks.json"


The hooks entry links to a json file, relative to the 'package.json' file. This file lists all registered hooks
inside the hooks property:




```
"hooks": [
   {"name": "dw.order.createOrderNo", "script": "./orders.ds"},
   {"name": "dw.order.afterOrderFailed", "script": "./orders.ds"},
]
```



A hook entry has a 'name' and a 'script' property.

- The 'name' contains the extension point, the hook name.
- The 'script' contains the script relative to the hooks file, with the exported hook function.



## Constant Summary

| Constant                                                                                                                      | Description                                         |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| [extensionPointAfterOrderFailed](#extensionpointafterorderfailed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.order.afterOrderFailed" | The extension point name dw.order.afterOrderFailed. |
| [extensionPointCreateOrderNo](#extensionpointcreateorderno): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.order.createOrderNo"          | The extension point name dw.order.createOrderNo.    |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                             | Description                                                                                                                                                                                                                   |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [afterOrderFailed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.OrderHooks.md#afterorderfailedorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)) | This hook is called after an order has been failed, for example by  [OrderMgr.failOrder(Order, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean) or by the automatic failing of orders that were not  completed in time. |
| [createOrderNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.OrderHooks.md#createorderno)()                                      | This hook is responsible for creating a new order number.                                                                                                                                                                     |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### extensionPointAfterOrderFailed

- extensionPointAfterOrderFailed: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.order.afterOrderFailed"
  - : The extension point name dw.order.afterOrderFailed.


---

### extensionPointCreateOrderNo

- extensionPointCreateOrderNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.order.createOrderNo"
  - : The extension point name dw.order.createOrderNo.


---

## Method Details

### afterOrderFailed(Order)
- afterOrderFailed(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : This hook is called after an order has been failed, for example by
      [OrderMgr.failOrder(Order, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean) or by the automatic failing of orders that were not
      completed in time. Use it to notify other systems or to record the outcome.
      
      
      The order is in status [Order.ORDER_STATUS_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_failed) when the hook is called. The hook is a
      notification only: the return value is ignored, and the hook cannot change the outcome of the order. Do not
      change the status of the order in the hook.
      
      
      The hook is called asynchronously, after the order has been failed and the transaction has been committed, and
      not as part of failing the order. The call is best effort: it is not retried, and it can be lost, for example
      when the server stops before the call is made. Do not rely on it as the only way to learn about a failed order.
      An exception thrown by the hook is logged and does not affect the order.
      
      
      The platform allows the hook a maximum of 2 seconds of wall-clock time. Set the timeouts of the services that the
      hook calls via `LocalServiceRegistry` below this maximum: the limit is only checked between script
      instructions, so the service timeout is the only bound on a call that waits for a response.
      
      ```
      exports.afterOrderFailed = function(order){
          Logger.info("Order {0} failed", order.orderNo);
          return new Status(Status.OK);
      };
      ```


    **Parameters:**
    - order - the order that has been failed

    **Returns:**
    - the status of the hook, which is ignored


---

### createOrderNo()
- createOrderNo(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : This hook is responsible for creating a new order number.
      
      
      By default order numbers are generated by using [OrderMgr.createOrderSequenceNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createordersequenceno). Use this hook
      to customize the order number generation. E.g. a prefix or suffix could be added.
      
      ```
      exports.createOrderNo = function(){
          var orderSeqNo = OrderMgr.createOrderSequenceNo();
          var prefix = Site.getCurrent().getSiteId();
          return prefix + "_"+orderSeqNo;
      };
      ```
      
      If the method returns `null` or an blank string order number generation will fall
      back to [OrderMgr.createOrderSequenceNo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createordersequenceno).
      
      
      The maximum length of the order number is 50 characters.


    **Returns:**
    - the order number


---


