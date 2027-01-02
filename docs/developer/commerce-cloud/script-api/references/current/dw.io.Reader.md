---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ee66d0976bb901d8245a9665ddc71df58259830e38065d0e60c16ce77ce6795
title: Class Reader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.Reader.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ba0b2fe4e2d2913a45956b7912b8b8813111fdebc8ea0df9a2f9e2901bf152c
products:
  - B2C Commerce
---

# Class Reader

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.Reader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md)

The class supports reading characters from a stream.


## All Known Subclasses
[FileReader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.FileReader.md)
## Property Summary

| Property | Description |
| --- | --- |
| ~~[lines](#lines): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)~~ `(read-only)` | The method reads the whole input stream, parses it and returns a list of strings. |
| ~~[string](#string): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)` | The method reads the whole input stream as one string and returns it. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Reader](#readerstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a reader from a string. |
| [Reader](#readerinputstream)([InputStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.InputStream.md)) | Create a reader from a stream using UTF-8 character encoding. |
| [Reader](#readerinputstream-string)([InputStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.InputStream.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Create a reader from a stream using the specified character encoding. |

## Method Summary

| Method | Description |
| --- | --- |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#close)() | Closes the reader. |
| ~~[getLines](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#getlines)()~~ | The method reads the whole input stream, parses it and returns a list of strings. |
| ~~[getString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#getstring)()~~ | The method reads the whole input stream as one string and returns it. |
| [read](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#read)() | Reads a single character from the stream. |
| ~~[read](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))~~ | Reads multiple characters from the stream as string. |
| [readLine](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readline)() | Reads the next line. |
| [readLines](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readlines)() | The method reads the whole input stream, parses it and returns a list of strings. |
| [readN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Reads n characters from the stream as string. |
| [readString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readstring)() | The method reads the whole input stream as one string and returns it. |
| [ready](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#ready)() | Identifies if this stream is ready to be read. |
| [skip](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#skipnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Skips the specified number of characters in the stream. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### lines
- ~~lines: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)~~ `(read-only)`
  - : The method reads the whole input stream, parses it and returns a list of strings.
      
      
      Using this method on large feeds is inherently unsafe and may lead to an out-of-memory condition. Instead use
      method [readLine()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readline) and process one line at a time.


    **Deprecated:**
**warning:** Use [readLines()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readlines)

---

### string
- ~~string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)`
  - : The method reads the whole input stream as one string and returns it.
      
      
      Using this method is unsafe if the length of the input stream is not known and may lead to an out-of-memory
      condition. Instead use method [readN(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnnumber).


    **Deprecated:**
**warning:** Use [readString()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readstring)

---

## Constructor Details

### Reader(String)
- Reader(source: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a reader from a string.

    **Parameters:**
    - source - the source string.


---

### Reader(InputStream)
- Reader(stream: [InputStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.InputStream.md))
  - : Create a reader from a stream using UTF-8 character encoding.

    **Parameters:**
    - stream - the input stream to use.


---

### Reader(InputStream, String)
- Reader(stream: [InputStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.InputStream.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Create a reader from a stream using the specified character encoding.

    **Parameters:**
    - stream - the input stream to use.
    - encoding - the encoding to use.


---

## Method Details

### close()
- close(): void
  - : Closes the reader.


---

### getLines()
- ~~getLines(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)~~
  - : The method reads the whole input stream, parses it and returns a list of strings.
      
      
      Using this method on large feeds is inherently unsafe and may lead to an out-of-memory condition. Instead use
      method [readLine()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readline) and process one line at a time.


    **Returns:**
    - a list of strings

    **Deprecated:**
**warning:** Use [readLines()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readlines)

---

### getString()
- ~~getString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : The method reads the whole input stream as one string and returns it.
      
      
      Using this method is unsafe if the length of the input stream is not known and may lead to an out-of-memory
      condition. Instead use method [readN(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnnumber).


    **Returns:**
    - a string, which represents the whole content of the InputStream

    **Throws:**
    - IOException - if something went wrong while reading from the underlying stream

    **Deprecated:**
**warning:** Use [readString()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readstring)

---

### read()
- read(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Reads a single character from the stream. The method returns null if the end of the stream is reached.

    **Returns:**
    - a single character in a string, or null if the end of the stream is reached


---

### read(Number)
- ~~read(length: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Reads multiple characters from the stream as string. The actual number of characters that were read can be
      determined from the length of the returned string. If the end of the stream is reached and no more characters can
      be read, the method exits with an exception.


    **Parameters:**
    - length - the number of characters to read.

    **Returns:**
    - a string whose length is controlled by the length parameter. The actual number of characters that were
              read can be determined from the length of the returned string.


    **Throws:**
    - an - exception if the stream is exhausted

    **Deprecated:**
**warning:** use [readN(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnnumber) instead which does not throw an exception if the stream is exhausted

---

### readLine()
- readLine(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Reads the next line.

    **Returns:**
    - A String containing the contents of the line, not including any line termination characters, or null if
              the end of the stream has been reached.



---

### readLines()
- readLines(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : The method reads the whole input stream, parses it and returns a list of strings.
      
      
      Using this method on large feeds is inherently unsafe and may lead to an out-of-memory condition. Instead use
      method [readLine()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readline) and process one line at a time.


    **Returns:**
    - a list of strings


---

### readN(Number)
- readN(n: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Reads n characters from the stream as string. The actual number of characters that were read can be determined
      from the length of the returned string. If the end of the stream is reached and no more characters can be read,
      the method returns null.


    **Parameters:**
    - n - the number of characters to read

    **Returns:**
    - a string whose maximum length is controlled by the n parameter, or null if the end of the stream is
              reached and no more characters can be read



---

### readString()
- readString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The method reads the whole input stream as one string and returns it.
      
      
      Using this method is unsafe if the length of the input stream is not known and may lead to an out-of-memory
      condition. Instead use method [readN(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Reader.md#readnnumber).


    **Returns:**
    - a string, which represents the whole content of the InputStream

    **Throws:**
    - IOException - if something went wrong while reading from the underlying stream


---

### ready()
- ready(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this stream is ready to be read.

    **Returns:**
    - true guarantees that the stream is ready to read without waiting for input. A false
      response means that the stream may or may not block to wait for input. Note that returning
      false does not guarantee that the next read() will block.



---

### skip(Number)
- skip(n: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Skips the specified number of characters in the stream.

    **Parameters:**
    - n - the number of characters to skip.


---


