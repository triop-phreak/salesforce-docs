---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5481378c3dd366cdb0b8b84e6cf33ce38a40a263c0e2c7662105f08c9c6b4ff3
title: Class RegionRenderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.RegionRenderSettings.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72c269ba2386d0be79559f91aefac119deafbd4fe24610822dae389d7248594a
products:
  - B2C Commerce
---

# Class RegionRenderSettings

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md)

A config that drives how the region is rendered. One can basically decide which kind of tag is used as wrapper
element (e.g. `<div>...</div>`) and which attributes are to be placed into this wrapper
element (e.g. `class="foo bar"`).


If no attributes are provided for the region render settings then the system default ones will apply. Also if no tag
name is provided then the system default one will apply.

- tag\_name : div
- attributes : {"class":"experience-region experience-\[REGION\_ID\]"}

Furthermore the render settings for components in this region can be specified - in case nothing is set per component
then the default component render setting will be applied during rendering. If also no default component render
setting is provided then the system default one will apply (see [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)).


**See Also:**
- [PageMgr.renderRegion(Region)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion)
- [PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings)


## Property Summary

| Property | Description |
| --- | --- |
| [attributes](#attributes): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#setattributesobject). |
| [defaultComponentRenderSettings](#defaultcomponentrendersettings): [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md) | Returns the default component render settings. |
| [tagName](#tagname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the tag name of the region wrapper element. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [RegionRenderSettings](#regionrendersettings)() | Creates region render settings which can then be configured further. |

## Method Summary

| Method | Description |
| --- | --- |
| [getAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#getattributes)() | Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#setattributesobject). |
| [getComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#getcomponentrendersettingscomponent)([Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md)) | Returns the component render settings for the given component. |
| [getDefaultComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#getdefaultcomponentrendersettings)() | Returns the default component render settings. |
| [getTagName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#gettagname)() | Returns the tag name of the region wrapper element. |
| [setAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#setattributesobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Sets the to be configured <String,String> attributes of the wrapper element. |
| [setComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#setcomponentrendersettingscomponent-componentrendersettings)([Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md), [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)) | Sets the component render settings for the given component. |
| [setDefaultComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#setdefaultcomponentrendersettingscomponentrendersettings)([ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)) | Sets the default component render settings. |
| [setTagName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#settagnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the tag name of the region wrapper element. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### attributes
- attributes: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#setattributesobject).


---

### defaultComponentRenderSettings
- defaultComponentRenderSettings: [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)
  - : Returns the default component render settings. These will be used during rendering of the components contained in
      the region in case no dedicated component render settings were provided per component. If also no default is
      supplied then the system default will be used during rendering.



---

### tagName
- tagName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tag name of the region wrapper element. Defaults to 'div'.


---

## Constructor Details

### RegionRenderSettings()
- RegionRenderSettings()
  - : Creates region render settings which can then be configured further. They are to be used for
      [PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings) calls.


    **See Also:**
    - [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)


---

## Method Details

### getAttributes()
- getAttributes(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the configured attributes of the wrapper element as set by [setAttributes(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md#setattributesobject).

    **Returns:**
    - the configured attributes of the wrapper element


---

### getComponentRenderSettings(Component)
- getComponentRenderSettings(component: [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md)): [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)
  - : Returns the component render settings for the given component. In case no explicitly specified settings are found
      for this component then the default one will be provided.


    **Parameters:**
    - component - the component to retrieve the render settings for

    **Returns:**
    - the component render settings or default component render settings if none were found for the given
              component



---

### getDefaultComponentRenderSettings()
- getDefaultComponentRenderSettings(): [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)
  - : Returns the default component render settings. These will be used during rendering of the components contained in
      the region in case no dedicated component render settings were provided per component. If also no default is
      supplied then the system default will be used during rendering.


    **Returns:**
    - the default component render settings


---

### getTagName()
- getTagName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tag name of the region wrapper element. Defaults to 'div'.

    **Returns:**
    - the tag name of the region wrapper element


---

### setAttributes(Object)
- setAttributes(attributes: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md)
  - : Sets the to be configured <String,String> attributes of the wrapper element. Set to `null` in case you
      want to system defaults to be applied.


    **Parameters:**
    - attributes - the to be configured attributes of the wrapper element

    **Returns:**
    - this


---

### setComponentRenderSettings(Component, ComponentRenderSettings)
- setComponentRenderSettings(component: [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md), componentRenderSettings: [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)): [RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md)
  - : Sets the component render settings for the given component.

    **Parameters:**
    - component - the component to set the render settings for
    - componentRenderSettings - the desired render settings

    **Returns:**
    - this


---

### setDefaultComponentRenderSettings(ComponentRenderSettings)
- setDefaultComponentRenderSettings(defaultComponentRenderSettings: [ComponentRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentRenderSettings.md)): [RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md)
  - : Sets the default component render settings. These will be used during rendering of the components contained in
      the region in case no dedicated component render settings were provided per component.


    **Parameters:**
    - defaultComponentRenderSettings - the default component render settings

    **Returns:**
    - this


---

### setTagName(String)
- setTagName(tagName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [RegionRenderSettings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.RegionRenderSettings.md)
  - : Sets the tag name of the region wrapper element. Must not be empty.

    **Parameters:**
    - tagName - the tag name of the region wrapper element

    **Returns:**
    - this


---


