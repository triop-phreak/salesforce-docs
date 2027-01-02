---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fca30bbee8e79f7d44c5d7bfedc2b876f496ce735040b7f244fb55940d789d2
title: Class StatusItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.StatusItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 752537437de06f5516a23caae087f855da91f5aa601e4a91e8dccdb3fc48573d
products:
  - B2C Commerce
---

# Class StatusItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.StatusItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md)

A StatusItem holds all the status information. Multi StatusItems are bundled
together into a Status.



## Property Summary

| Property | Description |
| --- | --- |
| [code](#code): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | The status code is the unique identifier for the message and can be used by  client programs to check for a specific status and to generate a localized  message. |
| [details](#details): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Returns the optional details for this StatusItem. |
| [error](#error): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns whether this Status Item represents and error. |
| [message](#message): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the default human readable message for this Status. |
| [parameters](#parameters): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) | Returns the parameters to construct a custom message. |
| [status](#status): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the status. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [StatusItem](#statusitem)() | Constructs a new OK StatusItem. |
| [StatusItem](#statusitemnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs a new StatusItem with the given status. |
| [StatusItem](#statusitemnumber-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new StatusItem with the given status and code. |
| [StatusItem](#statusitemnumber-string-string-object)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Constructs a new StatusItem with the given values. |

## Method Summary

| Method | Description |
| --- | --- |
| [addDetail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#adddetailstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Add an additional detail to this StatusItem. |
| [getCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#getcode)() | The status code is the unique identifier for the message and can be used by  client programs to check for a specific status and to generate a localized  message. |
| [getDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#getdetails)() | Returns the optional details for this StatusItem. |
| [getMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#getmessage)() | Returns the default human readable message for this Status. |
| [getParameters](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#getparameters)() | Returns the parameters to construct a custom message. |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#getstatus)() | Returns the status. |
| [isError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#iserror)() | Returns whether this Status Item represents and error. |
| [setCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#setcodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Method to set the status code. |
| [setMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#setmessagestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the default human readable message for this Status. |
| [setParameters](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#setparametersobject)([Object\[\]](TopLevel.Object.md)) | Sets the parameters for a custom message. |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#setstatusnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Set the status. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### code
- code: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The status code is the unique identifier for the message and can be used by
      client programs to check for a specific status and to generate a localized
      message.



---

### details
- details: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns the optional details for this StatusItem.


---

### error
- error: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether this Status Item represents and error.


---

### message
- message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the default human readable message for this Status.
      
      Note: Custom code and client programs must not use this message to identify
      a specific status. The getCode() must be used for that purpose. The actual
      message can change from release to release.



---

### parameters
- parameters: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns the parameters to construct a custom message.


---

### status
- status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the status.


---

## Constructor Details

### StatusItem()
- StatusItem()
  - : Constructs a new OK StatusItem.


---

### StatusItem(Number)
- StatusItem(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructs a new StatusItem with the given status.

    **Parameters:**
    - status - either [Status.OK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#ok) or  [Status.ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#error).


---

### StatusItem(Number, String)
- StatusItem(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), code: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs a new StatusItem with the given status and code.

    **Parameters:**
    - status - either [Status.OK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#ok) or  [Status.ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#error).
    - code - a string representing a more detailed status code, e.g. "IMPEX-120".


---

### StatusItem(Number, String, String, Object...)
- StatusItem(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), code: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), parameters: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))
  - : Constructs a new StatusItem with the given values.

    **Parameters:**
    - status - [Status.OK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#ok) or  [Status.ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#error).
    - code - a string representing a more detailed status code, e.g. "IMPEX-120".
    - message - a default human readable message
    - parameters - a list of parameters to construct a custom message


---

## Method Details

### addDetail(String, Object)
- addDetail(key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Add an additional detail to this StatusItem.

    **Parameters:**
    - key - the key for the detail.
    - value - the detail value.


---

### getCode()
- getCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The status code is the unique identifier for the message and can be used by
      client programs to check for a specific status and to generate a localized
      message.


    **Returns:**
    - the status code.


---

### getDetails()
- getDetails(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the optional details for this StatusItem.

    **Returns:**
    - the optional details for this StatusItem.


---

### getMessage()
- getMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the default human readable message for this Status.
      
      Note: Custom code and client programs must not use this message to identify
      a specific status. The getCode() must be used for that purpose. The actual
      message can change from release to release.


    **Returns:**
    - the default human readable message for this Status.


---

### getParameters()
- getParameters(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns the parameters to construct a custom message.

    **Returns:**
    - the parameters to construct a custom message.


---

### getStatus()
- getStatus(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the status.

    **Returns:**
    - either [Status.OK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#ok) or
      [Status.ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#error).



---

### isError()
- isError(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether this Status Item represents and error.

    **Returns:**
    - true is this item represents an error, false otherwise.


---

### setCode(String)
- setCode(code: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Method to set the status code.
      The status code is the unique identifier for the message and can be used by
      client programs to check for a specific status and to generate a localized
      message.


    **Parameters:**
    - code - the status code.


---

### setMessage(String)
- setMessage(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the default human readable message for this Status.

    **Parameters:**
    - message - the default human readable message for this Status.


---

### setParameters(Object[])
- setParameters(parameters: [Object\[\]](TopLevel.Object.md)): void
  - : Sets the parameters for a custom message.

    **Parameters:**
    - parameters - the parameters for a custom message.


---

### setStatus(Number)
- setStatus(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the status.

    **Parameters:**
    - status - either  [Status.OK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#ok) or  [Status.ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#error).


---


