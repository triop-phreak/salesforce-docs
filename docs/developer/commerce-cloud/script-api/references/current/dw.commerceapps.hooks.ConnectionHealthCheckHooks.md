---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29c26aeba375c3b7df9532017a2b5cb5e4dc9e6a7bd016297ffc780ab6ce2941
title: Class ConnectionHealthCheckHooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.commerceapps.hooks.ConnectionHealthCheckHooks.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.hooks.ConnectionHealthCheckHooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74706714ab65cbbb4b4ef98b3035935a7c12d3fef2156c871d721add05d55154
products:
  - B2C Commerce
---

# Class ConnectionHealthCheckHooks

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.commerceapps.hooks.ConnectionHealthCheckHooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.hooks.ConnectionHealthCheckHooks.md)

This interface represents the optional connection health check extension point for Commerce App providers. It lets a
Commerce App report whether its external service is reachable and operating correctly so Business Manager can surface
health on the app's installation details. Implementing this hook is not required &mdash; apps that do not depend on
an external connection may omit it entirely. When omitted, Business Manager does not display health status on the
app's tile.


A function must be defined inside a JavaScript source and must be exported. The script with the exported hook
function must be located inside a site cartridge. Inside the site cartridge a 'package.json' file with a 'hooks'
entry must exist.


```
"hooks": "./hooks.json"
```


The hooks entry links to a json file, relative to the 'package.json' file. This file lists all registered hooks
inside the hooks property:


```
"hooks": [
     {"name": "sfcc.app.tax.checkConnectionHealth", "script": "./checkConnectionHealth.js"}
]
```


A hook entry has a 'name' and a 'script' property.

- The 'name' contains the extension point, the hook name.
- The 'script' contains the script relative to the hooks file, with the exported hook function.



The hook is registered **per app domain** using the `sfcc.app.&lt;domain&gt;.checkConnectionHealth`
convention &mdash; for example, `sfcc.app.tax.checkConnectionHealth` for a tax app.


**IMPORTANT:** This hook should only be implemented and registered by Commerce Apps (applications
installed via the Commerce App framework with a CAP file). It is not intended for custom merchant cartridges or
storefront implementations.



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                               | Description                                                                          |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [checkConnectionHealth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.hooks.ConnectionHealthCheckHooks.md#checkconnectionhealth)() | Reports the current health of the Commerce App's connection to its external service. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### checkConnectionHealth()
- checkConnectionHealth(): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Reports the current health of the Commerce App's connection to its external service. The platform applies a CPU
      timeout, so implementations should be lightweight and time-bounded.
      
      
      The Business Manager connection-health endpoint that invokes this hook reports `unknown` when the hook
      times out, throws, or returns `null`. `dw.system.HookMgr\#callHook` itself rethrows any exception
      raised by the hook script &mdash; the `unknown` translation is applied by the BM endpoint dispatcher, not
      by `HookMgr`.
      
      
      The BM endpoint interprets the returned [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md) as follows: `Status.OK` &rarr; healthy;
      `Status.ERROR` with code [DEGRADED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.ConnectionHealthStatusCodes.md#status_code_degraded)
      &rarr; degraded; `Status.ERROR` with code
      [UNHEALTHY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.ConnectionHealthStatusCodes.md#status_code_unhealthy) (or any other ERROR code)
      &rarr; unhealthy. A `null` return is treated as `unknown`.
      
      
      Use [Status.addDetail(String, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#adddetailstring-object) with keys
      [ConnectionHealthStatusCodes.DETAIL_MESSAGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.ConnectionHealthStatusCodes.md#detail_message) and
      [ConnectionHealthStatusCodes.DETAIL_REMEDIATION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.ConnectionHealthStatusCodes.md#detail_remediation) to provide structured information for the
      BM UI. [DETAIL\_REMEDIATION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.commerceapps.ConnectionHealthStatusCodes.md#detail_remediation) should describe
      actionable steps the merchant can take when the connection is degraded or unhealthy.
      
      
      Both detail values are surfaced verbatim in Business Manager. To localize them for the BM admin's language, look
      up the strings via `dw.web.Resource` from the cartridge's resource bundles (e.g. files under
      `cartridge/templates/resources/`) instead of hard-coding English. The BM endpoint dispatcher invokes the
      hook in the BM session locale, so `Resource.msg(...)` resolves against the admin's language.
      
      
      ```
      var Resource = require('dw/web/Resource');
      var Status = require('dw/system/Status');
      
      exports.checkConnectionHealth = function () {
          var status = new Status(Status.ERROR, 'DEGRADED');
          status.addDetail('message', Resource.msg('healthcheck.degraded.message', 'taxapp', null));
          status.addDetail('remediation',
              Resource.msgf('healthcheck.degraded.remediation', 'taxapp', null, providerName));
          return status;
      };
      ```


    **Returns:**
    - the connection health status. A `null` return is treated as `unknown` by the BM endpoint.


---


