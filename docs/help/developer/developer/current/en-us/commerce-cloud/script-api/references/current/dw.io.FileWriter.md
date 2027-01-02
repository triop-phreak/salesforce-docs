---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 437f986eb45021e115c362c502d6a7b7c44b00d9565200987f8066ff374836a4
title: Class FileWriter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.FileWriter.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1523350beec428c7d8e961664fdbe611fa3e9721b1e50b56e0b88f07ed5ab46a
products:
  - B2C Commerce
---

# Class FileWriter

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.Writer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md)
    - [dw.io.FileWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md)

Convenience class for writing character files.


Files are stored in a shared file system where multiple processes could
access the same file. The client code is responsible for ensuring that no
more than one process writes to a file at a given time.


**Note:** when this class is used with sensitive data, be careful in persisting sensitive information to disk.



## Property Summary

| Property | Description |
| --- | --- |
| [lineSeparator](#lineseparator): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Get the current line separator (e.g. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [FileWriter](#filewriterfile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Constructs the writer for the specified file. |
| [FileWriter](#filewriterfile-boolean)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Constructs the writer for the specified file. |
| [FileWriter](#filewriterfile-string)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs the writer for the specified file with the specified encoding. |
| [FileWriter](#filewriterfile-string-boolean)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Constructs the writer for the specified file with the specified encoding. |

## Method Summary

| Method | Description |
| --- | --- |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#close)() | Closes the writer. |
| [getLineSeparator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#getlineseparator)() | Get the current line separator (e.g. |
| [setLineSeparator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#setlineseparatorstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Set the line separator (e.g. |
| [writeLine](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#writelinestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes the specified line and appends the line separator. |

### Methods inherited from class Writer

[close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#close), [flush](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#flush), [write](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#writestring), [write](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#writestring-number-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### lineSeparator
- lineSeparator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the current line separator (e.g. '\n' or '\r\n'), if no value is set the system default '\n' will be used.


---

## Constructor Details

### FileWriter(File)
- FileWriter(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md))
  - : Constructs the writer for the specified file. Uses "UTF-8" as encoding.
      
      
      To release system resources, close the writer by calling [close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#close).


    **Parameters:**
    - file - the file object to write to.


---

### FileWriter(File, Boolean)
- FileWriter(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), append: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))
  - : Constructs the writer for the specified file. Optional file append mode
      is supported. Uses "UTF-8" as encoding.
      
      
      To release system resources, close the writer by calling [close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#close).


    **Parameters:**
    - file - the file object to write to.
    - append - flag, whether the file should be written in append mode


---

### FileWriter(File, String)
- FileWriter(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs the writer for the specified file with the specified encoding.
      
      
      To release system resources, close the writer by calling [close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#close).


    **Parameters:**
    - file - the file object to write to.
    - encoding - the character encoding to use.


---

### FileWriter(File, String, Boolean)
- FileWriter(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), append: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))
  - : Constructs the writer for the specified file with the specified encoding.
      Optional file append mode is supported.
      
      
      To release system resources, close the writer by calling [close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md#close).


    **Parameters:**
    - file - the file object to write to.
    - encoding - the character encoding to use.
    - append - flag indicating whether the file should be written in append mode.


---

## Method Details

### close()
- close(): void
  - : Closes the writer.


---

### getLineSeparator()
- getLineSeparator(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the current line separator (e.g. '\n' or '\r\n'), if no value is set the system default '\n' will be used.


---

### setLineSeparator(String)
- setLineSeparator(lineSeparator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Set the line separator (e.g. '\n' or '\r\n'), if no value is set the system default '\n' will be used.

    **Parameters:**
    - lineSeparator - that will be written at the end of each line


---

### writeLine(String)
- writeLine(str: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes the specified line and appends the line separator.

    **Parameters:**
    - str - the line to write to the file.


---


