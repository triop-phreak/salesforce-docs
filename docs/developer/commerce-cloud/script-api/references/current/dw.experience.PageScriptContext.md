---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09ef556dd74a5da0e38d8d25e0cf589af0b997d6f18d60eff584412c131ff451
title: Class PageScriptContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.PageScriptContext.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f97245a3a606b835c5a726ab1fec5ef3c5500de97b73decc866314ee5ab524f
products:
  - B2C Commerce
---

# Class PageScriptContext

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.PageScriptContext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md)

This is the context that is handed over to the `render` and `serialize` function of the respective page type
script.


```
    String : render( [PageScriptContext](dw.experience.PageScriptContext.md) context)
    Object : serialize( [PageScriptContext](dw.experience.PageScriptContext.md) context)
```



## Property Summary

| Property                                                                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [content](#content): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`                              | Returns the processed version of the underlying unprocessed raw values (also see [Page.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getattributestring))  of this page's attributes which you can use in your respective page type `render` and `serialize` function  implementing your business and rendering/serialization functionality.                                                                                                                                                                                                                                  |
| [page](#page): [Page](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md) `(read-only)`                            | Returns the page for which the corresponding page type script is currently executed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ~~[renderParameters](#renderparameters): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)` | Returns the `parameters` argument as passed when kicking off page rendering via  <ul>   <li>[PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)</li>   <li>[PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)</li>  </ul>  and serialization  <ul>   <li>[PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)</li>   <li>[PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)</li>  </ul>          |
| [runtimeParameters](#runtimeparameters): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`   | Returns the `parameters` argument as passed when kicking off page rendering via  <ul>   <li>[PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)</li>   <li>[PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)</li>  </ul>  and page serialization via  <ul>   <li>[PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)</li>   <li>[PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)</li>  </ul> |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md#getcontent)()                       | Returns the processed version of the underlying unprocessed raw values (also see [Page.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getattributestring))  of this page's attributes which you can use in your respective page type `render` and `serialize` function  implementing your business and rendering/serialization functionality.                                                                                                                                                                                                                                  |
| [getPage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md#getpage)()                             | Returns the page for which the corresponding page type script is currently executed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ~~[getRenderParameters](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md#getrenderparameters)()~~ | Returns the `parameters` argument as passed when kicking off page rendering via  <ul>   <li>[PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)</li>   <li>[PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)</li>  </ul>  and serialization  <ul>   <li>[PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)</li>   <li>[PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)</li>  </ul>          |
| [getRuntimeParameters](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md#getruntimeparameters)()   | Returns the `parameters` argument as passed when kicking off page rendering via  <ul>   <li>[PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)</li>   <li>[PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)</li>  </ul>  and page serialization via  <ul>   <li>[PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)</li>   <li>[PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)</li>  </ul> |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### content
- content: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns the processed version of the underlying unprocessed raw values (also see [Page.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getattributestring))
      of this page's attributes which you can use in your respective page type `render` and `serialize` function
      implementing your business and rendering/serialization functionality. Processing the raw value is comprised of **expansion**
      and **conversion**, in this order.
      
      1. **expansion**- dynamic placeholders are transformed into actual values, for example url/link placeholders in       markup text are resolved to real URLs
      2. **conversion**- the raw value (see [Page.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getattributestring)) is resolved into an actual       DWScript object depending on the type of the attribute as specified in its respective attribute definition        
         - `boolean`-&gt; boolean
         - `category`-&gt; [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
         - `custom`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
         - `cms_record`-&gt; [CMSRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.cms.CMSRecord.md)
         - `enum`-&gt; either string or integer 
         - `file`-&gt; [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
         - `image`-&gt; [Image](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md)
         - `integer`-&gt; integer
         - `markup`-&gt; string
         - `page`-&gt; string
         - `product`-&gt; [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
         - `string`-&gt; string
         - `text`-&gt; string
         - `url`-&gt; string



---

### page
- page: [Page](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md) `(read-only)`
  - : Returns the page for which the corresponding page type script is currently executed.


---

### renderParameters
- ~~renderParameters: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)`
  - : Returns the `parameters` argument as passed when kicking off page rendering via
      
      - [PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)
      - [PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)
      
      and serialization
      
      - [PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)
      - [PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)


    **Deprecated:**
**warning:** Please use [getRuntimeParameters()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md#getruntimeparameters) instead.

---

### runtimeParameters
- runtimeParameters: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the `parameters` argument as passed when kicking off page rendering via
      
      - [PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)
      - [PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)
      
      and page serialization via
      
      - [PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)
      - [PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)



---

## Method Details

### getContent()
- getContent(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the processed version of the underlying unprocessed raw values (also see [Page.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getattributestring))
      of this page's attributes which you can use in your respective page type `render` and `serialize` function
      implementing your business and rendering/serialization functionality. Processing the raw value is comprised of **expansion**
      and **conversion**, in this order.
      
      1. **expansion**- dynamic placeholders are transformed into actual values, for example url/link placeholders in       markup text are resolved to real URLs
      2. **conversion**- the raw value (see [Page.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getattributestring)) is resolved into an actual       DWScript object depending on the type of the attribute as specified in its respective attribute definition        
         - `boolean`-&gt; boolean
         - `category`-&gt; [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
         - `custom`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
         - `cms_record`-&gt; [CMSRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.cms.CMSRecord.md)
         - `enum`-&gt; either string or integer 
         - `file`-&gt; [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
         - `image`-&gt; [Image](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md)
         - `integer`-&gt; integer
         - `markup`-&gt; string
         - `page`-&gt; string
         - `product`-&gt; [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
         - `string`-&gt; string
         - `text`-&gt; string
         - `url`-&gt; string


    **Returns:**
    - processed content attributes of the page


---

### getPage()
- getPage(): [Page](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md)
  - : Returns the page for which the corresponding page type script is currently executed.

    **Returns:**
    - the currently rendered page


---

### getRenderParameters()
- ~~getRenderParameters(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns the `parameters` argument as passed when kicking off page rendering via
      
      - [PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)
      - [PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)
      
      and serialization
      
      - [PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)
      - [PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)


    **Returns:**
    - the parameters passed to page rendering and serialization

    **Deprecated:**
**warning:** Please use [getRuntimeParameters()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md#getruntimeparameters) instead.

---

### getRuntimeParameters()
- getRuntimeParameters(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the `parameters` argument as passed when kicking off page rendering via
      
      - [PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)
      - [PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)
      
      and page serialization via
      
      - [PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)
      - [PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)


    **Returns:**
    - the parameters passed to page rendering and serialization


---


