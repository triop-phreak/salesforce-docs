---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 869e54d11a62844b01bd0ad6c95cf32c034a8ee65dc76685094f59eb1b2848cb
title: Class RequestHooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.RequestHooks.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ae66ba4770aeaeba73800855b7e99630ffc5636c0066a9874520c169a24bc3b
products:
  - B2C Commerce
---

# Class RequestHooks

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.RequestHooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.md)

This class represents all script hooks that can be registered to receive notifications about storefront requests.
It contains the extension points (hook names), and the functions that are called by each extension point.
A function must be defined inside a JavaScript source and must be exported.
The script with the exported hook function must be located inside a site cartridge.
Inside the site cartridge a 'package.json' file with a 'hooks' entry must exist.



```
"hooks": "./hooks.json"
```



The hooks entry links to a json file, relative to the 'package.json' file.
This file lists all registered hooks inside the hooks property:



```
"hooks": [
     {"name": "dw.system.request.onSession", "script": "./script.js"},
     {"name": "dw.system.request.onRequest", "script": "./script.js"},
]
```



A hook entry has a 'name' and a 'script' property.

- The 'name' contains the extension point, the hook name.
- The 'script' contains the script relative to the hooks file, with the exported hook function.



## Constant Summary

| Constant | Description |
| --- | --- |
| [extensionPointOnRequest](#extensionpointonrequest): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.system.request.onRequest" | The extension point name dw.system.request.onRequest. |
| [extensionPointOnSession](#extensionpointonsession): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.system.request.onSession" | The extension point name dw.system.request.onSession. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [onRequest](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.md#onrequest)() | The function is called by extension point [extensionPointOnRequest](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.md#extensionpointonrequest). |
| [onSession](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.md#onsession)() | The function is called by extension point [extensionPointOnSession](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.md#extensionpointonsession). |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### extensionPointOnRequest

- extensionPointOnRequest: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.system.request.onRequest"
  - : The extension point name dw.system.request.onRequest.


---

### extensionPointOnSession

- extensionPointOnSession: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "dw.system.request.onSession"
  - : The extension point name dw.system.request.onSession.


---

## Method Details

### onRequest()
- onRequest(): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointOnRequest](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.md#extensionpointonrequest).
      It is called when a storefront request was received from the client.


    **Returns:**
    - 
      - Status.OK for success.
      - Status.ERROR for error.



---

### onSession()
- onSession(): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointOnSession](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RequestHooks.md#extensionpointonsession).
      It is called when a new storefront session was started.


    **Returns:**
    - 
      - Status.OK for success.
      - Status.ERROR for error.



---


