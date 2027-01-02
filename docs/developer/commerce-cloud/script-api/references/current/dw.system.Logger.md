---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 014d2237349c7b80adb1ff727ce117e70cff9165c4de66d0bbfb0e942ea9c1df
title: Class Logger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.Logger.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da337ba1a867ce8ddcf18998dbaf12afc92826a52869f30c33293b76f4e35e39
products:
  - B2C Commerce
---

# Class Logger

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.Logger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md)

The Logger class provides logging utility methods.


## Property Summary

| Property | Description |
| --- | --- |
| [debugEnabled](#debugenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if debug logging is enabled. |
| [errorEnabled](#errorenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if error logging is enabled. |
| [infoEnabled](#infoenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if info logging is enabled. |
| [rootLogger](#rootlogger): [Log](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md) `(read-only)` | Returns the root logger object. |
| [warnEnabled](#warnenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | This method returns true if warning logging is enabled. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [debug](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#debugstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an debug level message. |
| static [error](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#errorstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an error level message. |
| static [getLogger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#getloggerstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the logger object for the given category. |
| static [getLogger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#getloggerstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the logger object for the given file name prefix and category. |
| static [getRootLogger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#getrootlogger)() | Returns the root logger object. |
| static [info](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#infostring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an information level message. |
| static [isDebugEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#isdebugenabled)() | This method returns true if debug logging is enabled. |
| static [isErrorEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#iserrorenabled)() | This method returns true if error logging is enabled. |
| static [isInfoEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#isinfoenabled)() | This method returns true if info logging is enabled. |
| static [isWarnEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#iswarnenabled)() | This method returns true if warning logging is enabled. |
| static [warn](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Logger.md#warnstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The method reports an warning level message. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### debugEnabled
- debugEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if debug logging is enabled.


---

### errorEnabled
- errorEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if error logging is enabled.


---

### infoEnabled
- infoEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if info logging is enabled.


---

### rootLogger
- rootLogger: [Log](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md) `(read-only)`
  - : Returns the root logger object.


---

### warnEnabled
- warnEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : This method returns true if warning logging is enabled.


---

## Method Details

### debug(String, Object...)
- static debug(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an debug level message. Arguments can be embedded
      into the message, e.g. like "Failure {0} in {1}". The method implements
      the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---

### error(String, Object...)
- static error(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an error level message. Arguments can be embedded
      into the message, e.g. like "Failure {0} in {1}". The method implements
      the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---

### getLogger(String)
- static getLogger(category: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Log](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md)
  - : Returns the logger object for the given category.

    **Parameters:**
    - category - - the category to get the logger for

    **Returns:**
    - the logger object for the given category.


---

### getLogger(String, String)
- static getLogger(fileNamePrefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), category: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Log](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md)
  - : Returns the logger object for the given file name prefix and category.
      Throws an exception if maximum number of custom log files per day has already been obtained.


    **Parameters:**
    - fileNamePrefix - - the file name prefix to identify the logger  must not be null or an empty string,  must be at least 3 characters long,  can contain characters a-z A-Z 0-9 '-' '\_' only,  can have up to 25 characters  must not start or end with '-' or '\_'  can only start or end with a-z A-Z 0-9
    - category - - the category to get the logger for, must not be null

    **Returns:**
    - the logger object for the given category.


---

### getRootLogger()
- static getRootLogger(): [Log](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Log.md)
  - : Returns the root logger object.

    **Returns:**
    - the root logger object.


---

### info(String, Object...)
- static info(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an information level message. Arguments can be embedded
      into the message, e.g. like "Failure {0} in {1}". The method implements
      the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---

### isDebugEnabled()
- static isDebugEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if debug logging is enabled.

    **Returns:**
    - true if logging of debug messages is enabled, false otherwise.


---

### isErrorEnabled()
- static isErrorEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if error logging is enabled.

    **Returns:**
    - true if logging of error messages is enabled, false otherwise.


---

### isInfoEnabled()
- static isInfoEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if info logging is enabled.

    **Returns:**
    - true if logging of info messages is enabled, false otherwise.


---

### isWarnEnabled()
- static isWarnEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : This method returns true if warning logging is enabled.

    **Returns:**
    - true if logging of warn messages is enabled, false otherwise.


---

### warn(String, Object...)
- static warn(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : The method reports an warning level message. Arguments can be embedded
      into the message, e.g. like "Failure {0} in {1}". The method implements
      the Java MessageFormat.format() syntax.


    **Parameters:**
    - msg - the message to log.
    - args - the arguments to insert into the message.


---


