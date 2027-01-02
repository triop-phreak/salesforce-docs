---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e8fad0f3c4c2049df7eda25ea18e189c275eaaa3f727c03c87e10469b9dc7ef
title: Class Log
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.Log.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba7ac451e3e10c353860db8202703ff287bae4e2206dd87cafa175242a9c5cb8
products:
  - B2C Commerce
---

# Class Log

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.Log](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md)

A log4j like logger instance. To obtain such an instance, use the [Logger.getRootLogger()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#getrootlogger) or
[Logger.getLogger(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#getloggerstring) or [Logger.getLogger(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#getloggerstring-string) methods.



## Property Summary

| Property | Description |
| --- | --- |
| [NDC](#ndc): [LogNDC](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.LogNDC.md) `(read-only)` | Returns the Nested Diagnostic Context for this script call. |
| [debugEnabled](#debugenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if debug logging is enabled for this logging instance. |
| [errorEnabled](#errorenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if error logging is enabled for this logging instance. |
| [infoEnabled](#infoenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if information logging is enabled for this logging instance. |
| [warnEnabled](#warnenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if warning logging is enabled for this logging instance. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [debug](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#debugstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an debug level message. |
| [error](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#errorstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an error level message. |
| [fatal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#fatalstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an warning level message. |
| static [getNDC](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#getndc)() | Returns the Nested Diagnostic Context for this script call. |
| [info](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#infostring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an information level message. |
| [isDebugEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#isdebugenabled)() | This method returns true if debug logging is enabled for this logging instance. |
| [isErrorEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#iserrorenabled)() | This method returns true if error logging is enabled for this logging instance. |
| [isInfoEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#isinfoenabled)() | This method returns true if information logging is enabled for this logging instance. |
| [isWarnEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#iswarnenabled)() | This method returns true if warning logging is enabled for this logging instance. |
| [warn](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md#warnstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an warning level message. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### NDC
- NDC: [LogNDC](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.LogNDC.md) `(read-only)`
  - : Returns the Nested Diagnostic Context for this script call.


---

### debugEnabled
- debugEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if debug logging is enabled for this logging instance.


---

### errorEnabled
- errorEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if error logging is enabled for this logging instance.


---

### infoEnabled
- infoEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if information logging is enabled for this logging instance.


---

### warnEnabled
- warnEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if warning logging is enabled for this logging instance.


---

## Method Details

### debug(String, Object...)
- debug(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an debug level message. Arguments can be embedded into the message, e.g. like "Failure {0} in
      {1}". The method implements the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---

### error(String, Object...)
- error(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an error level message. Arguments can be embedded into the message, e.g. like "Failure {0} in
      {1}". The method implements the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---

### fatal(String, Object...)
- fatal(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an warning level message. Arguments can be embedded into the message, e.g. like "Failure {0}
      in {1}". The method implements the Java MessageFormat.format() syntax. Note: Fatal log messages are always
      enabled and optionally send via E-Mail.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---

### getNDC()
- static getNDC(): [LogNDC](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.LogNDC.md)
  - : Returns the Nested Diagnostic Context for this script call.

    **Returns:**
    - the nested diagnostic context


---

### info(String, Object...)
- info(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an information level message. Arguments can be embedded into the message, e.g. like "Failure
      {0} in {1}". The method implements the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---

### isDebugEnabled()
- isDebugEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if debug logging is enabled for this logging instance.

    **Returns:**
    - true if logging of debug messages is enabled, false otherwise.


---

### isErrorEnabled()
- isErrorEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if error logging is enabled for this logging instance.

    **Returns:**
    - true if logging of error messages is enabled, false otherwise.


---

### isInfoEnabled()
- isInfoEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if information logging is enabled for this logging instance.

    **Returns:**
    - true if logging of information messages is enabled, false otherwise.


---

### isWarnEnabled()
- isWarnEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if warning logging is enabled for this logging instance.

    **Returns:**
    - true if logging of warning messages is enabled, false otherwise.


---

### warn(String, Object...)
- warn(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an warning level message. Arguments can be embedded into the message, e.g. like "Failure {0}
      in {1}". The method implements the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---


