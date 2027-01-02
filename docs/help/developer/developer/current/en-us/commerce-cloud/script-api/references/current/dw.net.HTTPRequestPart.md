---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fd45049c69d3357d2dbd1b0683d95a07c678d6872982efc7eb6e2c348e176ce
title: Class HTTPRequestPart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.net.HTTPRequestPart.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72d4372fb809d4dcf79e56a2992c6a3de12cb49b47866df6e353b24f99ffb0b2
products:
  - B2C Commerce
---

# Class HTTPRequestPart

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.net.HTTPRequestPart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md)

This represents a part in a multi-part HTTP POST request.


A part always has a name and value. The value may be a String, Bytes, or the contents of a File.


A character encoding may be specified for any of these, and the content type and a file name may additionally be
specified for the Bytes and File types.


**Note:** when this class is used with sensitive data, be careful in persisting sensitive information.



## Property Summary

| Property | Description |
| --- | --- |
| [bytesValue](#bytesvalue): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md) `(read-only)` | Get the Bytes value of the part. |
| [contentType](#contenttype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the content type of this part. |
| [encoding](#encoding): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the charset to be used to encode the string. |
| [fileName](#filename): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the file name to use when sending a file part. |
| [fileValue](#filevalue): [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md) `(read-only)` | Get the file value of the part. |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the name of the part. |
| [stringValue](#stringvalue): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the string value of the part. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [HTTPRequestPart](#httprequestpartstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Construct a part representing a simple string name/value pair. |
| [HTTPRequestPart](#httprequestpartstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Construct a part representing a simple string name/value pair. |
| [HTTPRequestPart](#httprequestpartstring-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Construct a part representing a name/File pair. |
| [HTTPRequestPart](#httprequestpartstring-bytes)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Construct a part representing a name/bytes pair. |
| [HTTPRequestPart](#httprequestpartstring-bytes-string-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Construct a part representing a name/File pair. |
| [HTTPRequestPart](#httprequestpartstring-file-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Construct a part representing a name/File pair. |
| [HTTPRequestPart](#httprequestpartstring-file-string-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Construct a part representing a name/File pair. |

## Method Summary

| Method | Description |
| --- | --- |
| [getBytesValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md#getbytesvalue)() | Get the Bytes value of the part. |
| [getContentType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md#getcontenttype)() | Returns the content type of this part. |
| [getEncoding](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md#getencoding)() | Get the charset to be used to encode the string. |
| [getFileName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md#getfilename)() | Get the file name to use when sending a file part. |
| [getFileValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md#getfilevalue)() | Get the file value of the part. |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md#getname)() | Get the name of the part. |
| [getStringValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md#getstringvalue)() | Get the string value of the part. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### bytesValue
- bytesValue: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md) `(read-only)`
  - : Get the Bytes value of the part.


---

### contentType
- contentType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the content type of this part.


---

### encoding
- encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the charset to be used to encode the string.


---

### fileName
- fileName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the file name to use when sending a file part.


---

### fileValue
- fileValue: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md) `(read-only)`
  - : Get the file value of the part.


---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the name of the part.


---

### stringValue
- stringValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the string value of the part.


---

## Constructor Details

### HTTPRequestPart(String, String)
- HTTPRequestPart(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Construct a part representing a simple string name/value pair. The HTTP
      message uses "US-ASCII" as the default character set for the part.


    **Parameters:**
    - name - The name of the part.
    - value - The string to post.


---

### HTTPRequestPart(String, String, String)
- HTTPRequestPart(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Construct a part representing a simple string name/value pair. The HTTP
      message uses the specified encoding or "US-ASCII" if null is passed
      for the part.


    **Parameters:**
    - name - The name of the part.
    - value - The string to post.
    - encoding - The charset to be used to encode the string, if null the             default is used.


---

### HTTPRequestPart(String, File)
- HTTPRequestPart(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md))
  - : Construct a part representing a name/File pair. The HTTP message will use
      "application/octet-stream" as the content type and "ISO-8859-1" as the character
      set for the part.


    **Parameters:**
    - name - The name of the file part
    - file - The file to post


---

### HTTPRequestPart(String, Bytes)
- HTTPRequestPart(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), data: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md))
  - : Construct a part representing a name/bytes pair. The HTTP message will use
      "application/octet-stream" as the content type without a character set.


    **Parameters:**
    - name - The name of the file part
    - data - The bytes to post


---

### HTTPRequestPart(String, Bytes, String, String, String)
- HTTPRequestPart(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), data: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), contentType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), fileName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Construct a part representing a name/File pair.
      
      
      
      - If both contentType and encoding are null, then the part will be defaulted to use "application/octet-stream"  as the content-type without an encoding.    - If only the encoding is null, then the contentType will be used without an encoding.        - If only the contentType is null, then it will be defaulted to "text/plain".      


    **Parameters:**
    - name - The name of the file part
    - data - The bytes to post
    - contentType - The content type for this part, if null or blank the default is used.
    - encoding - the charset encoding for this part, if null or blank the default is used.
    - fileName - The file name to use in the Mime header, or null to not use one.


---

### HTTPRequestPart(String, File, String, String)
- HTTPRequestPart(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), contentType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Construct a part representing a name/File pair.
      
      
      
      - If both contentType and encoding are null, then the part will be defaulted to use "application/octet-stream"  as the content-type and "ISO-8859-1" as the encoding.    - If only the encoding is null, then the contentType will be used without an encoding.        - If only the contentType is null, then it will be defaulted to "text/plain".      


    **Parameters:**
    - name - The name of the file part
    - file - The file to post
    - contentType - The content type for this part, if null or blank the default is used.
    - encoding - the charset encoding for this part, if null or blank the default is used


---

### HTTPRequestPart(String, File, String, String, String)
- HTTPRequestPart(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), contentType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), fileName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Construct a part representing a name/File pair.
      
      
      
      - If both contentType and encoding are null, then the part will be defaulted to use "application/octet-stream"  as the content-type and "ISO-8859-1" as the encoding.    - If only the encoding is null, then the contentType will be used without an encoding.        - If only the contentType is null, then it will be defaulted to "text/plain".      


    **Parameters:**
    - name - The name of the file part
    - file - The file to post
    - contentType - The content type for this part, if null or blank the default is used.
    - encoding - the charset encoding for this part, if null or blank the default is used
    - fileName - The file name to use in the Mime header, or null to use the name of the given file.


---

## Method Details

### getBytesValue()
- getBytesValue(): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Get the Bytes value of the part.

    **Returns:**
    - The Bytes value, or null if this part is not a Bytes part.


---

### getContentType()
- getContentType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the content type of this part.

    **Returns:**
    - The content type, or null if content type was not specified.


---

### getEncoding()
- getEncoding(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the charset to be used to encode the string.

    **Returns:**
    - The charset, or null if charset was not specified.


---

### getFileName()
- getFileName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the file name to use when sending a file part.

    **Returns:**
    - File name to use in the Mime header, or null for default behavior.


---

### getFileValue()
- getFileValue(): [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)
  - : Get the file value of the part.

    **Returns:**
    - The file value, or null if this part is not a file part.


---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the name of the part.

    **Returns:**
    - The part name, never null.


---

### getStringValue()
- getStringValue(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the string value of the part.

    **Returns:**
    - The string value, or null if this part is not a string part.


---


