---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 352c626d2d2d571737d689bac4b6eabb84e85b56c541dadf3f2052fadd12d3d0
title: Class Cache
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.Cache.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Cache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ded7338793ae928af25bc0d177bb8bcc7394e788b0904ba1699e09fb0c7fa765
products:
  - B2C Commerce
---

# Class Cache

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.Cache](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Cache.md)

The Cache class represents a custom cache.


A cache stores data over multiple requests. Each cartridge can define its own
caches for different business requirements. To limit the
visibility of cache entries by scope, for example, by site, catalog, or
external system, include the scope reference when constructing the
key. For example:


```
   var cache = CacheMgr.getCache( 'SiteConfigurations' );
   cache.get( Site.current.ID + "config", function loadSiteConfiguration() {return loadCfg( Site.current );} );
```




Do not build the cache key using personal user data, since the key might be
visible in log messages.



There is never a guarantee that a stored object can be retrieved from the
cache. The storage allocated for entries is limited and clearing or
invalidation might occur at any time. To maintain the cache size limits, the
cache evicts entries that are less likely to be used again. For example, the
cache might evict an entry because it hasn't been used recently or very
often. Cache entries aren't synchronized between different application
servers.



The cache returns immutable copies of the original objects put into the
cache. Lists are converted to arrays during this process. Only JavaScript
primitive values and tree-like object structures can be stored as entries.
Object structures can consist of arrays, lists, and basic JavaScript
objects. Script API classes are not supported, except [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
and its subclasses. `null` can be stored as a value.
`undefined` can't be stored.



See [CacheMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.CacheMgr.md) for details about how to configure a custom cache.



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Cache.md#getstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the value associated with key in this cache. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Cache.md#getstring-function)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Returns the value associated with key in this cache, or invokes the loader function to generate the entry if  there is no entry found. |
| [invalidate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Cache.md#invalidatestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Removes the cache entry for key (if one exists) manually before the cache's eviction strategy goes into effect. |
| [put](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Cache.md#putstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Stores the specified entry directly into the cache, replacing any previously cached entry for key if one exists. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### get(String)
- get(key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the value associated with key in this cache. If there is no entry in the cache then
      `undefined` is returned.


    **Parameters:**
    - key - The cache key.

    **Returns:**
    - The stored value or `undefined` if no value is found in the cache.


---

### get(String, Function)
- get(key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), loader: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the value associated with key in this cache, or invokes the loader function to generate the entry if
      there is no entry found. The generated entry is stored for future retrieval. If the loader function returns
      `undefined`, this value is not stored in the cache.


    **Parameters:**
    - key - The cache key.
    - loader - The loader function that is called if no value is stored in the cache.

    **Returns:**
    - The value found in the cache or the value returned from the loader function call.


---

### invalidate(String)
- invalidate(key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Removes the cache entry for key (if one exists) manually before the cache's eviction strategy goes into effect.

    **Parameters:**
    - key - The cache key.


---

### put(String, Object)
- put(key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Stores the specified entry directly into the cache, replacing any previously cached entry for key if one exists.
      Storing `undefined` as value has the same effect as calling [invalidate(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Cache.md#invalidatestring) for that key.


    **Parameters:**
    - key - The cache key.
    - value - The value to be store in the cache.


---


