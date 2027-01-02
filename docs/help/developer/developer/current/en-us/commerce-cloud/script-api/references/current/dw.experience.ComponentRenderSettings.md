---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fc92fd695805a6df4cfc9d51a007dce65830e3e6c169b5bbdbc53ded79bb06c
title: Class ComponentRenderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.ComponentRenderSettings.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d5e90369b663ff070011d1fa1b210dd3e669bba2553ccc92e17ee3b188c8c3d
products:
  - B2C Commerce
---

# Class ComponentRenderSettings

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)

A config that drives how the component is rendered. One can basically decide which kind of tag is used as wrapper
element (e.g. `<div>...</div>`) and which attributes are to be placed into this wrapper
element (e.g. `class="foo bar"`). In case no attributes are provided then the system default settings will
apply. In case no tag name is provided then the system default one will apply.

- tag\_name : div
- attributes : {"class":"experience-component experience-\[COMPONENT\_TYPE\_ID\]"}

As the \[COMPONENT\_TYPE\_ID\] can contain dots due to its package like naming scheme (e.g. assets.image)
any occurrences of these dots will be replaced by dashes (e.g. assets-image) so that CSS selectors
do not have to be escaped.


**See Also:**
- [RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md)


## Property Summary

| Property | Description |
| --- | --- |
| [attributes](#attributes): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#setattributesobject). |
| [tagName](#tagname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the tag name of the component wrapper element. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [ComponentRenderSettings](#componentrendersettings)() | Creates region render settings which can then be configured further. |

## Method Summary

| Method | Description |
| --- | --- |
| [getAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#getattributes)() | Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#setattributesobject). |
| [getTagName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#gettagname)() | Returns the tag name of the component wrapper element. |
| [setAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#setattributesobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Sets the to be configured <String,String> attributes of the wrapper element. |
| [setTagName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#settagnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the tag name of the component wrapper element. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### attributes
- attributes: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#setattributesobject).


---

### tagName
- tagName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tag name of the component wrapper element. Defaults to 'div'.


---

## Constructor Details

### ComponentRenderSettings()
- ComponentRenderSettings()
  - : Creates region render settings which can then be configured further. They are to be used for detailed
      configuration of a [RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md) which is subsequently used for
      [PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings) calls.


    **See Also:**
    - [RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md)


---

## Method Details

### getAttributes()
- getAttributes(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md#setattributesobject).

    **Returns:**
    - the configured attributes of the wrapper element


---

### getTagName()
- getTagName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tag name of the component wrapper element. Defaults to 'div'.

    **Returns:**
    - the tag name of the component wrapper element


---

### setAttributes(Object)
- setAttributes(attributes: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)
  - : Sets the to be configured <String,String> attributes of the wrapper element. Set it to `null` in case
      you want to system defaults to be applied.


    **Parameters:**
    - attributes - the to be configured attributes of the wrapper element

    **Returns:**
    - this


---

### setTagName(String)
- setTagName(tagName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)
  - : Sets the tag name of the component wrapper element. Must not be empty.

    **Parameters:**
    - tagName - the tag name of the component wrapper element

    **Returns:**
    - this


---


