---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e2c3e84d09687df7b67f653648dc8c0cbf2f0aeb4160d5973a3dadfe34ab5cf
title: Class ISML
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.template.ISML.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.template.ISML.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f474494d0d913408a5e5561d997aa0cb43a4d85bf4cb84d7ae6c1fbe5776ec59
products:
  - B2C Commerce
---

# Class ISML

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.template.ISML](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.template.ISML.md)

This class provides support for rendering ISML templates. For more details about the ISML syntax, refer to the
Commerce Cloud Digital developer documentation. Templates are stored as \*.isml files. They are located in a
locale-specific folder under the '/cartridge/templates' folder, with '/cartridge/template/default' being the default
locale. The template name arguments of the various render methods represent the template path (without file ending)
within this folder structure.


Example for rendering a template with arguments from JavaScript code:


```
let isml = require('dw/template/ISML');
isml.renderTemplate('helloworld', {
    Message: 'Hello, World!'
});
```


Example code for accessing the template arguments in the 'helloworld.isml' template from the above code snippet:


```
The message is: <isprint value="${pdict.Message}" />
```



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [renderTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.template.ISML.md#rendertemplatestring---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Renders an ISML template and writes the output to the current response. |
| static [renderTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.template.ISML.md#rendertemplatestring-object---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Renders an ISML template and writes the output to the current response. |
| static [renderTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.template.ISML.md#rendertemplatestring---variant-2)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Renders an ISML template and writes the output to the current response. |
| static [renderTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.template.ISML.md#rendertemplatestring-object---variant-2)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Renders an ISML template and writes the output to the current response. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### renderTemplate(String) - Variant 1
- static renderTemplate(template: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Renders an ISML template and writes the output to the current response. The template may contain ISML tags which
      control the character encoding, content type, caching behavior and so on of the response (see ISML
      documentation).


    **Parameters:**
    - template - the template path

    **API Version:**
**note:** No longer available as of version 17.7.
Puts template arguments into the global pipeline dictionary.

---

### renderTemplate(String, Object) - Variant 1
- static renderTemplate(template: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), templateArgs: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Renders an ISML template and writes the output to the current response. The template may contain ISML tags which
      control the character encoding, content type, caching behavior and so on of the response (see ISML
      documentation). This method takes an additional JavaScript object as argument. Its properties are accessible for
      script expressions in the template under the "pdict.\*" variable.


    **Parameters:**
    - template - the template path
    - templateArgs - the template arguments object

    **API Version:**
**note:** No longer available as of version 17.7.
Puts template arguments into the global pipeline dictionary.

---

### renderTemplate(String) - Variant 2
- static renderTemplate(template: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Renders an ISML template and writes the output to the current response. The template may contain ISML tags which
      control the character encoding, content type, caching behavior and so on of the response (see ISML
      documentation).


    **Parameters:**
    - template - the template path

    **API Version:**
**note:** Available from version 17.7.
Keeps template arguments in a local pipeline dictionary scope. This avoids side-effects on other templates.

---

### renderTemplate(String, Object) - Variant 2
- static renderTemplate(template: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), templateArgs: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Renders an ISML template and writes the output to the current response. The template may contain ISML tags which
      control the character encoding, content type, caching behavior and so on of the response (see ISML
      documentation). This method takes an additional JavaScript object as argument. Its properties are accessible for
      script expressions in the template under the "pdict.\*" variable.


    **Parameters:**
    - template - the template path
    - templateArgs - the template arguments object

    **API Version:**
**note:** Available from version 17.7.
Keeps template arguments in a local pipeline dictionary scope. This avoids side-effects on other templates.

---


