---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1caae9a8ae3d0e00afc32d98369f34bcde0da1d97635eaf43042839ddc43f1b5
title: Class RandomAccessFileReader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.RandomAccessFileReader.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dd17369ed3b15214311b4a49a79ed362a09f1daaf6f5765adb9806608ce81a7
products:
  - B2C Commerce
---

# Class RandomAccessFileReader

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.RandomAccessFileReader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md)

Instances of this class support reading from a random access file. A random
access file behaves like a large array of bytes stored in the file system.
There is a kind of cursor, or index into the implied array, called the file
pointer. Read operations read bytes starting at the file pointer and advance
the file pointer past the bytes read. The file pointer can be read by the
getPosition method and set by the setPosition method.



## Constant Summary

| Constant                                                                | Description                                                                                                                               |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| [MAX_READ_BYTES](#max_read_bytes): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10240 | The maximum number of bytes that a single call to [readBytes(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#readbytesnumber) can return == 10KB |

## Property Summary

| Property                                            | Description                              |
| --------------------------------------------------- | ---------------------------------------- |
| [position](#position): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the current offset in this file. |

## Constructor Summary

| Constructor                                                                  | Description                                                     |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [RandomAccessFileReader](#randomaccessfilereaderfile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Construct a reader for random read access to the provided file. |

## Method Summary

| Method                                                                                         | Description                                                                                             |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#close)()                                               | Closes this random access file reader and releases any system resources  associated with the stream.    |
| [getPosition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#getposition)()                                   | Returns the current offset in this file.                                                                |
| [length](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#length)()                                             | Returns the length of this file.                                                                        |
| [readByte](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#readbyte)()                                         | Reads a signed eight-bit value from the file starting from the current  file pointer.                   |
| [readBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#readbytesnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))     | Reads up to n bytes from the file starting at the current file pointer.                                 |
| [setPosition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#setpositionnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the file-pointer offset, measured from the beginning of this file,  at which the next read occurs. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### MAX_READ_BYTES

- MAX_READ_BYTES: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10240
  - : The maximum number of bytes that a single call to [readBytes(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#readbytesnumber) can return == 10KB


---

## Property Details

### position
- position: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the current offset in this file.


---

## Constructor Details

### RandomAccessFileReader(File)
- RandomAccessFileReader(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md))
  - : Construct a reader for random read access to the provided file.
      
      
      To release system resources, close the reader by calling [close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#close).


    **Parameters:**
    - file - The file to be read. Must not be null.

    **Throws:**
    - IOException - If the given file object does not denote an existing              regular file


---

## Method Details

### close()
- close(): void
  - : Closes this random access file reader and releases any system resources
      associated with the stream.


    **Throws:**
    - IOException - if an I/O error occurs.


---

### getPosition()
- getPosition(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the current offset in this file.

    **Returns:**
    - the offset from the beginning of the file, in bytes, at which the
              next read occurs.


    **Throws:**
    - IOException - if an I/O error occurs.


---

### length()
- length(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the length of this file.

    **Returns:**
    - the length of this file, measured in bytes.

    **Throws:**
    - IOException - if an I/O error occurs.


---

### readByte()
- readByte(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Reads a signed eight-bit value from the file starting from the current
      file pointer. Since the byte is interpreted as signed, the value returned
      will always be between -128 and +127.


    **Returns:**
    - the next byte of this file as a signed eight-bit byte.

    **Throws:**
    - IOException - if an I/O error occurs or if this file has reached              the end.


---

### readBytes(Number)
- readBytes(numBytes: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Reads up to n bytes from the file starting at the current file pointer.
      If there are fewer than n bytes remaining in the file, then as many bytes
      as possible are read. If no bytes remain in the file, then null is
      returned.


    **Parameters:**
    - numBytes - The number of bytes to read. Must be non-negative and             smaller than [MAX_READ_BYTES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.RandomAccessFileReader.md#max_read_bytes) or an exception             will be thrown.

    **Returns:**
    - A Bytes object representing the read bytes or null if no bytes
              were read.


    **Throws:**
    - IOException - if an I/O error occurs.
    - IllegalArgumentException - if numBytes&lt; 0 or numBytes &gt; MAX\_READ\_BYTES.


---

### setPosition(Number)
- setPosition(position: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the file-pointer offset, measured from the beginning of this file,
      at which the next read occurs. The offset may be set beyond the end of
      the file.


    **Parameters:**
    - position - the offset position, measured in bytes from the beginning             of the file, at which to set the file pointer

    **Throws:**
    - IOException - if position is less than 0 or if an I/O error occurs.


---


