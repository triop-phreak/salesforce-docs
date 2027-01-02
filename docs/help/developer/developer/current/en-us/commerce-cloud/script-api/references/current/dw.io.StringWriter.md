---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9140298b2566c80da46ea213ecfaab6fec6a879a2cd2c1758358ce84f22a52f3
title: Class StringWriter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.StringWriter.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.StringWriter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7426bc9001081607fd65e8a2355ed907c83a3f6a347f3a0a6a7de8ca00b8a789
products:
  - B2C Commerce
---

# Class StringWriter

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.Writer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md)
    - [dw.io.StringWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.StringWriter.md)

A Writer that can be used to generate a String.


In most cases it is not necessary to use StringWriter. If the final
destination of the output is a file, use [FileWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileWriter.md) directly.
This will help to reduce memory usage. If you wish to transfer a feed to a
remote FTP, SFTP or WebDAV server, first write the feed to the file system
using FileWriter and optionally [CSVStreamWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.CSVStreamWriter.md) or
[XMLStreamWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md), then upload the file with
[FTPClient.putBinary(String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#putbinarystring-file),
[SFTPClient.putBinary(String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#putbinarystring-file), or
[WebDAVClient.put(String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.WebDAVClient.md#putstring-file).


**Note:** when this class is used with sensitive data, be careful in persisting sensitive information to disk.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [StringWriter](#stringwriter)() | Creates a new StringWriter. |

## Method Summary

| Method | Description |
| --- | --- |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.StringWriter.md#tostring)() | Returns a string representation of this writer. |
| [write](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.StringWriter.md#writestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Write the given string to the stream. |
| [write](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.StringWriter.md#writestring-number-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Write the given string to the stream. |

### Methods inherited from class Writer

[close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#close), [flush](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#flush), [write](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#writestring), [write](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md#writestring-number-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### StringWriter()
- StringWriter()
  - : Creates a new StringWriter.


---

## Method Details

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a string representation of this writer.

    **Returns:**
    - a string representation of this writer.


---

### write(String)
- write(str: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Write the given string to the stream.

    **Parameters:**
    - str - the string to write to the stream.


---

### write(String, Number, Number)
- write(str: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), off: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), len: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Write the given string to the stream.

    **Parameters:**
    - str - the string to write to the stream.
    - off - the offset from which to start writing characters to the             stream.
    - len - the number of characters to write from the stream.


---


