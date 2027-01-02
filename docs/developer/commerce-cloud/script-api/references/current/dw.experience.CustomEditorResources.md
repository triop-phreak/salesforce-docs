---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0cfff92966cc0c52b6ea799393e2015c45bbf57ec943dbaa69f586eb0637144
title: Class CustomEditorResources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.CustomEditorResources.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.CustomEditorResources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b896f3f8d5185e1f5f0f42fcee1bdc7b1aee384d4b0b65c0dff7d281a7b88c13
products:
  - B2C Commerce
---

# Class CustomEditorResources

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.CustomEditorResources](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.CustomEditorResources.md)

This class represents the resources of a custom editor, i.e. URLs to scripts and styles which are required for
client side functionality in Page Designer in context of the corresponding custom attribute UI. These resources
are initially specified as part of your custom editor type (i.e. the respective json file). If needed you can
revise and refine them as part of the `init` function that is called during initialization of the
[CustomEditor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.CustomEditor.md), i.e. is subject to your implementation of the respective custom editor type js file.


**See Also:**
- [CustomEditor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.CustomEditor.md)


## Property Summary

| Property | Description |
| --- | --- |
| [scripts](#scripts): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Returns the specified script resource URLs. |
| [styles](#styles): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Returns the specified style URLs. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getScripts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.CustomEditorResources.md#getscripts)() | Returns the specified script resource URLs. |
| [getStyles](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.CustomEditorResources.md#getstyles)() | Returns the specified style URLs. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### scripts
- scripts: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Returns the specified script resource URLs. You can further modify this list
      at runtime of your `init` function to add more required scripts.
      Absolute URLs will be retained, relative paths will be resolved to absolute
      ones based on the cartridge path for static resources (e.g. similar to
      what [URLUtils.httpStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpstaticstring) or
      [URLUtils.httpsStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpsstaticstring)) does.



---

### styles
- styles: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Returns the specified style URLs. You can further modify this list
      at runtime of your `init` function to add more required styles.
      Absolute URLs will be retained, relative paths will be resolved to absolute
      ones based on the cartridge path for static resources (e.g. similar to
      what [URLUtils.httpStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpstaticstring) or
      [URLUtils.httpsStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpsstaticstring)) does.



---

## Method Details

### getScripts()
- getScripts(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns the specified script resource URLs. You can further modify this list
      at runtime of your `init` function to add more required scripts.
      Absolute URLs will be retained, relative paths will be resolved to absolute
      ones based on the cartridge path for static resources (e.g. similar to
      what [URLUtils.httpStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpstaticstring) or
      [URLUtils.httpsStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpsstaticstring)) does.


    **Returns:**
    - the script resources, will never be `null`


---

### getStyles()
- getStyles(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns the specified style URLs. You can further modify this list
      at runtime of your `init` function to add more required styles.
      Absolute URLs will be retained, relative paths will be resolved to absolute
      ones based on the cartridge path for static resources (e.g. similar to
      what [URLUtils.httpStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpstaticstring) or
      [URLUtils.httpsStatic(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.md#httpsstaticstring)) does.


    **Returns:**
    - the style resources, will never be `null`


---


