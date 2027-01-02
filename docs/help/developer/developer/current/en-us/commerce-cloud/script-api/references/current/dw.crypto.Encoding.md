---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 629adc3241d70519f1bf0b3b4a70a1618085efbc09181f1ba01234fcfd19c70d
title: Class Encoding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.crypto.Encoding.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1b7f4c1339210873815db8f57904f75d4099cea55ee4c1e3d736e5f90c06397
products:
  - B2C Commerce
---

# Class Encoding

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.crypto.Encoding](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md)

Utility class which handles several common character encodings.


## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [fromBase64](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#frombase64string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Decode the given string which represents a sequence of characters encoded in base-64 to a byte array. |
| static [fromHex](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#fromhexstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Converts a String representing hexadecimal values into an array of bytes  of those same values. |
| static [fromURI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#fromuristring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Decodes a URL safe string into its original form. |
| static [fromURI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#fromuristring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Decodes a URL safe string into its original form using the specified  encoding. |
| static [toBase64](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#tobase64bytes)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Convert the given byte array to a string encoded in base-64. |
| static [toBase64URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#tobase64urlbytes)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Convert the given byte array to a string encoded in base-64 for URLs. |
| static [toHex](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#tohexbytes)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Converts an array of bytes into a string representing the hexadecimal  values of each byte in order. |
| static [toURI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#touristring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Encodes a string into its URL safe form according to the  "application/x-www-form-urlencoded" encoding scheme using the default  encoding. |
| static [toURI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Encoding.md#touristring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Encodes a string into its URL safe form according to the  "application/x-www-form-urlencoded" encoding scheme using the specified  encoding. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### fromBase64(String)
- static fromBase64(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Decode the given string which represents a sequence of characters encoded in base-64 to a byte array. This
      operation supports both the base-64 and base-64 for URL formats. Characters not in the base-64 alphabet are
      ignored. An exception is thrown if a null value is passed.
      
      
      Note: This decoding operation is limited to the maximum number of bytes that a Bytes object can hold. See
      [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md).


    **Parameters:**
    - string - A string consisting of characters in base-64 alphabet to decode.

    **Returns:**
    - The decoded array of bytes.


---

### fromHex(String)
- static fromHex(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Converts a String representing hexadecimal values into an array of bytes
      of those same values. The returned byte array will be half the length of
      the passed, as it takes two characters to represent any given byte. An
      exception is thrown if the passed string has an odd number of character
      or if any characters in the string are not valid hexadecimal characters.
      An exception is thrown if a null value is passed.
      
      Note: This decoding operation is limited to the maximum number of bytes
      that a Bytes object can hold. See [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md).


    **Parameters:**
    - string - A string containing only hex characters to decode.

    **Returns:**
    - The decoded array of bytes.


---

### fromURI(String)
- static fromURI(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Decodes a URL safe string into its original form. Escaped characters are
      converted back to their original representation. An exception is thrown
      if URL decoding is unsuccessful or if null is passed.


    **Parameters:**
    - string - The string to decode.

    **Returns:**
    - The decoded string.


---

### fromURI(String, String)
- static fromURI(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Decodes a URL safe string into its original form using the specified
      encoding. Escaped characters are converted back to their original
      representation. An exception is thrown if URL decoding is unsuccessful or
      if the specified encoding is unsupported or if null is passed for either
      argument.


    **Parameters:**
    - string - The string to decode.
    - encoding - The name of a supported encoding.

    **Returns:**
    - The decoded string.


---

### toBase64(Bytes)
- static toBase64(bytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Convert the given byte array to a string encoded in base-64.  This method
      does not chunk the data by adding line breaks.  An exception is thrown
      if a null value is passed.


    **Parameters:**
    - bytes - The array of bytes to encode.

    **Returns:**
    - The encoded string containing only Base64 characters.


---

### toBase64URL(Bytes)
- static toBase64URL(bytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Convert the given byte array to a string encoded in base-64 for URLs.  This method does not chunk the data by
      adding line breaks and it does not add any padding.  An exception is thrown if a null value is passed.


    **Parameters:**
    - bytes - The array of bytes to encode.

    **Returns:**
    - The encoded string containing only Base64URL characters.


---

### toHex(Bytes)
- static toHex(bytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts an array of bytes into a string representing the hexadecimal
      values of each byte in order. The returned string will be double the
      length of the passed array, as it takes two characters to represent any
      given byte. An exception is thrown if a null value is passed.


    **Parameters:**
    - bytes - The array of bytes to encode.

    **Returns:**
    - The encoded string containing only hex characters.


---

### toURI(String)
- static toURI(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encodes a string into its URL safe form according to the
      "application/x-www-form-urlencoded" encoding scheme using the default
      encoding. Unsafe characters are escaped. An exception is thrown if a null
      value is passed.


    **Parameters:**
    - string - The string to encode.

    **Returns:**
    - The encoded string.


---

### toURI(String, String)
- static toURI(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encodes a string into its URL safe form according to the
      "application/x-www-form-urlencoded" encoding scheme using the specified
      encoding. Unsafe characters are escaped. An exception is thrown if the
      specified encoding is unsupported. An exception is thrown if either
      argument is null.


    **Parameters:**
    - string - The string to encode.
    - encoding - The name of a supported encoding.

    **Returns:**
    - The encoded string.


---


