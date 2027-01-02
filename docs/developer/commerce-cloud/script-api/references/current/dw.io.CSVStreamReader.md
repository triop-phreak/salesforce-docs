---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a9ebfa2a2b5f562c35d4e5bfbadb9d4c11df386e1e0f3f5835df8005c9092f4
title: Class CSVStreamReader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.CSVStreamReader.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.CSVStreamReader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3add161dafb66501236569efee01e431620b8a1b99169839f2d8e872a154b53
products:
  - B2C Commerce
---

# Class CSVStreamReader

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.CSVStreamReader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.CSVStreamReader.md)

The class supports reading a CSV file. The reader supports handling CSV
entries where the separator is contained in quotes and also CSV entries where
a quoted entry contains newline characters.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [CSVStreamReader](#csvstreamreaderreader)([Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md)) | Creates a new CSVReader with a ',' as separator character and a '"' as  quote character. |
| [CSVStreamReader](#csvstreamreaderreader-string)([Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new CSVReader with the specified separator character and a '"'  as quote character. |
| [CSVStreamReader](#csvstreamreaderreader-string-string)([Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new CSVReader with the specified separator character and the  specified quote character. |
| [CSVStreamReader](#csvstreamreaderreader-string-string-number)([Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Creates a new CSVReader. |

## Method Summary

| Method | Description |
| --- | --- |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.CSVStreamReader.md#close)() | Closes the underlying reader. |
| [readAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.CSVStreamReader.md#readall)() | Returns a list of lines representing the entire CSV file. |
| [readNext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.CSVStreamReader.md#readnext)() | Returns the next line from the input stream. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### CSVStreamReader(Reader)
- CSVStreamReader(ioreader: [Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md))
  - : Creates a new CSVReader with a ',' as separator character and a '"' as
      quote character. The reader doesn't skip any header lines.


    **Parameters:**
    - ioreader - the reader to use.


---

### CSVStreamReader(Reader, String)
- CSVStreamReader(ioreader: [Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md), separator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new CSVReader with the specified separator character and a '"'
      as quote character. The reader doesn't skip any header lines.


    **Parameters:**
    - ioreader - the reader to use.
    - separator - a string, which represents the separator character.


---

### CSVStreamReader(Reader, String, String)
- CSVStreamReader(ioreader: [Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md), separator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), quote: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new CSVReader with the specified separator character and the
      specified quote character. The reader doesn't skip any header lines.


    **Parameters:**
    - ioreader - the reader to use.
    - separator - a string, which represents the separator character.
    - quote - a string, which represents the quote character.


---

### CSVStreamReader(Reader, String, String, Number)
- CSVStreamReader(ioreader: [Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md), separator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), quote: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), skip: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Creates a new CSVReader. The separator character, the quote character and
      the number of header lines can be specified in the call.


    **Parameters:**
    - ioreader - the reader to use.
    - separator - a string, which represents the separator character.
    - quote - a string, which represents the quote character.
    - skip - the number of lines to skip at the beginning of the file.


---

## Method Details

### close()
- close(): void
  - : Closes the underlying reader.


---

### readAll()
- readAll(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list of lines representing the entire CSV file. Each line is a
      array of strings.
      
      
      Using this method on large feeds is inherently unsafe and may lead to an
      out-of-memory condition. Instead use method [readNext()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.CSVStreamReader.md#readnext) and
      process entries line by line.


    **Returns:**
    - a list of lines representing the entire CSV file.


---

### readNext()
- readNext(): [String\[\]](TopLevel.String.md)
  - : Returns the next line from the input stream. The line is returned as an
      array of strings. The method returns null if the end of the stream is
      reached.


    **Returns:**
    - the next line from the input stream as an array of strings.


---


