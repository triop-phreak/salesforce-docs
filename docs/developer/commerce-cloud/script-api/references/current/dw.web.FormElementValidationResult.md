---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b56b98aead778803ff032aedf0c69d19b96e78af9c132b14a1a3beb88029189
title: Class FormElementValidationResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.FormElementValidationResult.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9d9e1218b37a80e29450952d5c5beec7e989452862c76bd45e73858cc9c43f9
products:
  - B2C Commerce
---

# Class FormElementValidationResult

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.FormElementValidationResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.md)

Represents a form element validation result. The validation script specified for form groups and fields can create
such FormElementValidationResult with the desired validity, message and data and can then return it. The server side form
element validation will evaluate these settings, i.e. calculate the corresponding element validity and message. The optional
data provided with this instance will be kept and can be accessed again from the form element after server side validation.



## Property Summary

| Property | Description |
| --- | --- |
| [data](#data): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Provides optional data acquired during validation. |
| [message](#message): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Provides an optional message in case of validation failure. |
| [valid](#valid): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | States if the validation succeeded or failed. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [FormElementValidationResult](#formelementvalidationresultboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Creates a FormElementValidationResult with given setting for the validity but without any message. |
| [FormElementValidationResult](#formelementvalidationresultboolean-string)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a FormElementValidationResult with given setting for the validity and corresponding message. |
| [FormElementValidationResult](#formelementvalidationresultboolean-string-map)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)) | Creates a FormElementValidationResult with given setting for the validity and corresponding message. |

## Method Summary

| Method | Description |
| --- | --- |
| [addData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.md#adddataobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Adds optional data acquired during validation. |
| [getData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.md#getdata)() | Provides optional data acquired during validation. |
| [getMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.md#getmessage)() | Provides an optional message in case of validation failure. |
| [isValid](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.md#isvalid)() | States if the validation succeeded or failed. |
| [setMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.md#setmessagestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets an optional message in case of validation failure. |
| [setValid](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormElementValidationResult.md#setvalidboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Sets if the validation succeeded or failed. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### data
- data: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Provides optional data acquired during validation.


---

### message
- message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Provides an optional message in case of validation failure.


---

### valid
- valid: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : States if the validation succeeded or failed.


---

## Constructor Details

### FormElementValidationResult(Boolean)
- FormElementValidationResult(valid: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))
  - : Creates a FormElementValidationResult with given setting for the validity but without any message.

    **Parameters:**
    - valid - the desired validity


---

### FormElementValidationResult(Boolean, String)
- FormElementValidationResult(valid: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a FormElementValidationResult with given setting for the validity and corresponding message.
      This is especially useful to represent a failed validation including some error message.


    **Parameters:**
    - valid - the desired validity
    - message - the desired message


---

### FormElementValidationResult(Boolean, String, Map)
- FormElementValidationResult(valid: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), data: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md))
  - : Creates a FormElementValidationResult with given setting for the validity and corresponding message.
      This is especially useful to represent a failed validation including some error message. Additional
      data can be stored, too.


    **Parameters:**
    - valid - the desired validity
    - message - the desired message
    - data - the desired data


---

## Method Details

### addData(Object, Object)
- addData(key: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Adds optional data acquired during validation.

    **Parameters:**
    - key - the key for which the data value will be stored
    - value - the data value that is stored for the given key


---

### getData()
- getData(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Provides optional data acquired during validation.

    **Returns:**
    - the data acquired during validation


---

### getMessage()
- getMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Provides an optional message in case of validation failure.

    **Returns:**
    - the message for validation failure


---

### isValid()
- isValid(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : States if the validation succeeded or failed.

    **Returns:**
    - true if the validation succeeded


---

### setMessage(String)
- setMessage(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets an optional message in case of validation failure.

    **Parameters:**
    - message - the message for validation failure


---

### setValid(Boolean)
- setValid(valid: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Sets if the validation succeeded or failed.

    **Parameters:**
    - valid - if the validation succeeded


---


