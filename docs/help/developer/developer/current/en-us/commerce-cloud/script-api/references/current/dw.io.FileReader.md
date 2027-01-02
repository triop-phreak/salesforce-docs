---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40cba947a59ffa76fd372d8faa2c4218b681c0adccc142a03cab0697a47295a0
title: Class FileReader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.FileReader.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileReader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ba6e9e50643e913c5446f3ebac44a22811ce5d5c46f252d436ebbaae9120860
products:
  - B2C Commerce
---

# Class FileReader

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md)
    - [dw.io.FileReader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileReader.md)

File reader class.


## Constructor Summary

| Constructor | Description |
| --- | --- |
| [FileReader](#filereaderfile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Constructs the reader. |
| [FileReader](#filereaderfile-string)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs the reader. |

## Method Summary

| Method | Description |
| --- | --- |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileReader.md#close)() | Closes the reader. |

### Methods inherited from class Reader

[close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#close), [getLines](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#getlines), [getString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#getstring), [read](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#read), [read](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnumber), [readLine](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readline), [readLines](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readlines), [readN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnnumber), [readString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readstring), [ready](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#ready), [skip](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#skipnumber)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### FileReader(File)
- FileReader(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md))
  - : Constructs the reader.
      
      
      To release system resources, close the reader by calling [close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileReader.md#close).


    **Parameters:**
    - file - the file object to read.


---

### FileReader(File, String)
- FileReader(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs the reader.
      
      
      To release system resources, close the reader by calling [close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileReader.md#close).


    **Parameters:**
    - file - the file object to read.
    - encoding - the character encoding to use.


---

## Method Details

### close()
- close(): void
  - : Closes the reader.


---


