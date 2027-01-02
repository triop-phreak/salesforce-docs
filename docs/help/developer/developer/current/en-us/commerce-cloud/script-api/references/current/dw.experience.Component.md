---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bcb2c42abbe7130dd7426e2d0b0f758dccddb0850e502e7bc4f1e2251e47189
title: Class Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.Component.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d0c473b034ce8a02db42cabed9dfc70ca4bd260c644e5c3242912a39beb2136
products:
  - B2C Commerce
---

# Class Component

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md)

This class represents a page designer managed component as part of a
page. A component comprises of multiple regions that again hold components,
thus spanning a hierarchical tree of components. Using the [PageMgr.renderRegion(Region)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion) or
[PageMgr.renderRegion(Region, RegionRenderSettings)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderregionregion-regionrendersettings) a region can be rendered which
implicitly includes rendering of all contained visible components. All
content attributes (defined by the corresponding component type) can be
accessed, reading the accordant persisted values as provided by the content editor
who created this component.


**See Also:**
- [Page](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md)
- [Region](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Region.md)
- [PageMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md)


## Property Summary

| Property                                                      | Description                            |
| ------------------------------------------------------------- | -------------------------------------- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`         | Returns the id of this component.      |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`     | Returns the name of this component     |
| [typeID](#typeid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the type id of this component. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                      | Description                                                                  |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [getAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>Returns the raw attribute value identified by the specified attribute id. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getid)()                                                 | Returns the id of this component.                                            |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getname)()                                             | Returns the name of this component                                           |
| [getRegion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#getregionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))       | Returns the component region that matches the given id.                      |
| [getTypeID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md#gettypeid)()                                         | Returns the type id of this component.                                       |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the id of this component.


---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of this component


---

### typeID
- typeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the type id of this component.


---

## Method Details

### getAttribute(String)
- getAttribute(attributeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : 
      Returns the raw attribute value identified by the specified attribute id.
      By raw attribute value we denote the unprocessed value as provided for the attribute
      driven by the type of the respective attribute definition:
      
      - `boolean`-&gt; boolean
      - `category`-&gt; string representing a catalog category ID
      - `custom`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)that originates from a stringified curly brackets {} JSON object
      - `cms_record`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)that originates from a stringified curly brackets {} JSON object whose entries must adhere to the `cmsrecord.json`schema
      - `enum`-&gt; either string or integer
      - `file`-&gt; string representing a file path within a library
      - `image`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)that originates from a stringified curly brackets {} JSON object whose entries must adhere to the `content/schema/image.json`schema
      - `integer`-&gt; integer
      - `markup`-&gt; string representing HTML markup
      - `page`-&gt; string representing a page ID
      - `product`-&gt; string representing a product SKU
      - `string`-&gt; string
      - `text`-&gt; string
      - `url`-&gt; string representing a URL
      
      
      
      
      
      There is two places an attribute value can come from - either it was persisted at design time (e.g.
      by the merchant by editing a component in Page Designer) or it was injected in shape of an aspect attribute at rendering time
      through the execution of code. The persistent value, if existing, takes precedence over the injected aspect
      attribute one. Injection of a value through an aspect attribute will only occur if the component attribute's
      attribute definition was declared using the `"dynamic_lookup"` property and its aspect attribute alias matches
      the ID of the respective aspect attribute.
      
      
      
      Accessing the raw value can be helpful if render and serialization logic of the
      component needs to operate on these unprocessed values. An unprocessed value
      might be fundamentally different from its processed counterpart, the latter being
      provided through the content dictionary (see [ComponentScriptContext.getContent()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentScriptContext.md#getcontent))
      when the render/serialize function of the component is invoked.


    **Parameters:**
    - attributeID - the id of the desired attribute

    **Returns:**
    - the unprocessed raw value of the desired attribute, or null if not found


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the id of this component.

    **Returns:**
    - the component id


---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of this component

    **Returns:**
    - the component name


---

### getRegion(String)
- getRegion(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Region](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Region.md)
  - : Returns the component region that matches the given id.

    **Parameters:**
    - id - the id of the desired component region

    **Returns:**
    - the region, or null if not found.


---

### getTypeID()
- getTypeID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type id of this component.

    **Returns:**
    - the component type id


---


