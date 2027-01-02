---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75da92bbfe52561a7770d807a8478eef2cd3234e14e258f5df2eefedaff8271c
title: Class Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.Template.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46b8704e2a7dbfcd44edf7ff4b53751701e777ea73e209448583562c805482f2
products:
  - B2C Commerce
---

# Class Template

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Template](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md)

Reads an ISML template from the file system and renders it into a
[MimeEncodedText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.md) object. Optional substitution values can be
passed to the isml template via the [render(Map)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#rendermap)
method. Substitution parameters can be accessed within the template through


```
    <isprint value="${param.parameter}">
```


or for backward compatibility through


```
    <isprint value="${pdict.parameter}">
```


The access through pdict only gives access to the parameter map provided at
rendering time and doesn't offer access to the system PipelineDictionary. The
pdict access to the property map is only considered to ease the transition
from SendMail pipelet API based templates. If the PipelineDictionary or
properties of the PipelineDictionary are needed, they need to be included in
the Property map passed to the render method.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Template](#templatestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new template. |
| [Template](#templatestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new template with the locale being set to the given localeID. |

## Method Summary

| Method | Description |
| --- | --- |
| [render](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#render)() | Renders the template specified at instantiation time, without any  substitution parameters. |
| [render](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#rendermap)([Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)) | Renders the template specified at instantiation time with the given  substitution parameters. |
| [setLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#setlocalestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets an optional localeID which is used instead of the current requests  localeID. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### Template(String)
- Template(templateName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new template. Doesn't render the template until
      [render()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#render) or [render(Map)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#rendermap)
      is invoked. The current request localeID will be used for Rendering.


    **Parameters:**
    - templateName - file system path to the ISML template


---

### Template(String, String)
- Template(templateName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), localeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new template with the locale being set to the given localeID.
      Rendering doesn't happen until [render()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#render) or
      [render(Map)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#rendermap) is invoked.


    **Parameters:**
    - templateName - file system path to the ISML template
    - localeID - localeID to be used for Rendering


---

## Method Details

### render()
- render(): [MimeEncodedText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.md)
  - : Renders the template specified at instantiation time, without any
      substitution parameters. Any isprint tags referring to param/pdict will
      be unresolved and will be replaced with empty strings. If there's an
      explicit localeID set through [setLocale(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#setlocalestring),
      it takes precedence over the localeID associated with the current
      request.


    **Returns:**
    - MimeEncodedText with isprint tags referring to param/pdict
              replaced with an empty String



---

### render(Map)
- render(params: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)): [MimeEncodedText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.md)
  - : Renders the template specified at instantiation time with the given
      substitution parameters. These parameters are available to ISML templates
      through variables named 'param' and 'pdict'. Note that in this context,
      pdict is not referring to the system PipelineDictionary, as the System
      Pipeline Dictionary is not accessible from this script API. If there's an
      explicit localeID set through [setLocale(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md#setlocalestring),
      it takes precedence over the localeID associated with the current
      request.


    **Parameters:**
    - params - Map of substitution parameters which are specified within the             ISML template. Access is available from within the ISML             template through named variables param or pdict.

    **Returns:**
    - MimeEncodedText containing the rendered template. Variables in
              the template referring to param/pdict are replaced with the value
              from the params map or empty if the value isn't found in the map



---

### setLocale(String)
- setLocale(localeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Template](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Template.md)
  - : Sets an optional localeID which is used instead of the current requests
      localeID.


    **Parameters:**
    - localeID - to be used for processing this template. Throws an exception             if localeID is blank

    **Returns:**
    - this Template object


---


