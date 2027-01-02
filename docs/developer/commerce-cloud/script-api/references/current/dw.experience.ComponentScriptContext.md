---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b489f21b62eb52acec5727bbd3925b709a17f81d7ae412dcf0a44284bc449c44
title: Class ComponentScriptContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.ComponentScriptContext.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentScriptContext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ec8f4aaece01c517d4186b033475a6a17dd96f389a120025e9091313deb6e27
products:
  - B2C Commerce
---

# Class ComponentScriptContext

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.ComponentScriptContext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentScriptContext.md)

This is the context that is handed over to the `render` and `serialize` function of the respective component type
script.

```
    String : render( [ComponentScriptContext](dw.experience.ComponentScriptContext.md) context)
    Object : serialize( [ComponentScriptContext](dw.experience.ComponentScriptContext.md) context)
```



## Property Summary

| Property                                                                                                                               | Description                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [component](#component): [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md) `(read-only)`                                                         | Returns the component for which the corresponding component type script is currently executed.                                                                                                                                                                                                                                                                 |
| [componentRenderSettings](#componentrendersettings): [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md) `(read-only)` | As components are implicitly rendered as part of their hosting region via  [PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings) there is the possibility  to define render settings for the region itself but also for its contained components.                                             |
| [content](#content): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`                                                                               | Returns the processed version of the underlying unprocessed raw values (also see [Component.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring))  of this component's attributes which you can use in your respective component type `render` and `serialize` function  implementing your business and rendering/serialization functionality. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                             | Description                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getComponent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentScriptContext.md#getcomponent)()                             | Returns the component for which the corresponding component type script is currently executed.                                                                                                                                                                                                                                                                 |
| [getComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentScriptContext.md#getcomponentrendersettings)() | As components are implicitly rendered as part of their hosting region via  [PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings) there is the possibility  to define render settings for the region itself but also for its contained components.                                             |
| [getContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentScriptContext.md#getcontent)()                                 | Returns the processed version of the underlying unprocessed raw values (also see [Component.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring))  of this component's attributes which you can use in your respective component type `render` and `serialize` function  implementing your business and rendering/serialization functionality. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### component
- component: [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md) `(read-only)`
  - : Returns the component for which the corresponding component type script is currently executed.


---

### componentRenderSettings
- componentRenderSettings: [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md) `(read-only)`
  - : As components are implicitly rendered as part of their hosting region via
      [PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings) there is the possibility
      to define render settings for the region itself but also for its contained components.
      The latter will be provided here so you further set or refine them for your component
      as part of the `render` function, i.e. to drive the shape of the
      component wrapper element.



---

### content
- content: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns the processed version of the underlying unprocessed raw values (also see [Component.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring))
      of this component's attributes which you can use in your respective component type `render` and `serialize` function
      implementing your business and rendering/serialization functionality. Processing the raw value is comprised of **expansion**
      and **conversion**, in this order.
      
      1. **expansion**- dynamic placeholders are transformed into actual values, for example url/link placeholders in       markup text are resolved to real URLs
      2. **conversion**- the raw value (see [Component.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring)) is resolved into an actual       DWScript object depending on the type of the attribute as specified in its respective attribute definition        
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

## Method Details

### getComponent()
- getComponent(): [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md)
  - : Returns the component for which the corresponding component type script is currently executed.

    **Returns:**
    - the currently rendered component


---

### getComponentRenderSettings()
- getComponentRenderSettings(): [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)
  - : As components are implicitly rendered as part of their hosting region via
      [PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings) there is the possibility
      to define render settings for the region itself but also for its contained components.
      The latter will be provided here so you further set or refine them for your component
      as part of the `render` function, i.e. to drive the shape of the
      component wrapper element.


    **Returns:**
    - the component render settings


---

### getContent()
- getContent(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the processed version of the underlying unprocessed raw values (also see [Component.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring))
      of this component's attributes which you can use in your respective component type `render` and `serialize` function
      implementing your business and rendering/serialization functionality. Processing the raw value is comprised of **expansion**
      and **conversion**, in this order.
      
      1. **expansion**- dynamic placeholders are transformed into actual values, for example url/link placeholders in       markup text are resolved to real URLs
      2. **conversion**- the raw value (see [Component.getAttribute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring)) is resolved into an actual       DWScript object depending on the type of the attribute as specified in its respective attribute definition        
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
    - processed content attributes of the component


---


