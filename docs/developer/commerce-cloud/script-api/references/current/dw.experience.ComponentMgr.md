---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f3febed49b4d0dcd14fbdfef563a37618b0d1461328ab39560369c1f23fc5b9
title: Class ComponentMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.ComponentMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6271b47ce311ad083727fc1c7cab90ae6143c51b1bea8b2cfb897b3f029a19a8
products:
  - B2C Commerce
---

# Class ComponentMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.ComponentMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md)

Provides functionality for getting and rendering page designer managed components.
[getComponent(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md#getcomponentstring) looks up a component by ID and returns the corresponding Script API
component, or null if it cannot be found. [renderComponent(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md#rendercomponentstring-string) renders a component
as a standalone entry point outside any page and returns the first-layer remote include.


Rendering parameters travel through remote-include URLs and should be kept small.


**See Also:**
- [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md)
- [PageMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md)


## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                           | Description                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| static [getComponent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md#getcomponentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                            | Returns the component identified by the specified id.                                              |
| static [renderComponent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md#rendercomponentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                      | Renders the component identified by the specified id as a standalone entry point outside any page. |
| static [renderComponent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md#rendercomponentstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Renders the component identified by the specified id as a standalone entry point outside any page. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### getComponent(String)
- static getComponent(componentID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md)
  - : Returns the component identified by the specified id.

    **Parameters:**
    - componentID - the id of the component

    **Returns:**
    - the component, or null if not found.


---

### renderComponent(String)
- static renderComponent(componentID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Renders the component identified by the specified id as a standalone entry point outside any page.

    **Parameters:**
    - componentID - the id of the component that will be rendered

    **Returns:**
    - the first-layer remote include that will yield the component markup

    **See Also:**
    - [renderComponent(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md#rendercomponentstring-string)


---

### renderComponent(String, String)
- static renderComponent(componentID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), parameters: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Renders the component identified by the specified id as a standalone entry point outside any page.
      The provided parameters travel through remote-include URLs to the component render function and
      should be kept small to stay within URL length limits.


    **Parameters:**
    - componentID - the id of the component that will be rendered
    - parameters - the optional parameters passed to component rendering

    **Returns:**
    - the first-layer remote include that will yield the component markup

    **See Also:**
    - [renderComponent(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.ComponentMgr.md#rendercomponentstring)


---


