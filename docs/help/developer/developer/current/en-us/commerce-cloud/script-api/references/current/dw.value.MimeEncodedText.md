---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26d6041a5b91068e22603d275535a78d1cf814a4e9d5c8542a201aff6135560c
title: Class MimeEncodedText
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.value.MimeEncodedText.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 492c91a14b13a978f4aa16911a8209252e25d02268594cefdb0214ad40b16319
products:
  - B2C Commerce
---

# Class MimeEncodedText

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.value.MimeEncodedText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.md)

Container for an arbitrary text string its mime type, and encoding


## Property Summary

| Property | Description |
| --- | --- |
| [encoding](#encoding): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the encoding of the text. |
| [mimeType](#mimetype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the mime type of the text. |
| [text](#text): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the text. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [MimeEncodedText](#mimeencodedtextstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new MimeEncodedText with explicit values for mime type and  encoding. |
| [MimeEncodedText](#mimeencodedtextstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new MimeEncodedText with the given String as text, mime type of  "text/plain;charset=UTF-8" and encoding of "UTF-8" |

## Method Summary

| Method | Description |
| --- | --- |
| [getEncoding](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.md#getencoding)() | Returns the encoding of the text. |
| [getMimeType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.md#getmimetype)() | Returns the mime type of the text. |
| [getText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.MimeEncodedText.md#gettext)() | Returns the text. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### encoding
- encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the encoding of the text. Encoding is set at creation time and
      can't be changed afterwards



---

### mimeType
- mimeType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the mime type of the text. Mime type is set at creation time and
      can't be changed afterwards.



---

### text
- text: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the text. Text is set at creation time and can't be changed
      afterwards.



---

## Constructor Details

### MimeEncodedText(String, String, String)
- MimeEncodedText(text: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), mimeType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new MimeEncodedText with explicit values for mime type and
      encoding.


    **Parameters:**
    - text - text to be stored
    - mimeType - mime type of the text. For example, "text/plain" or             "text/html"
    - encoding - Encoding of the text. For example, "UTF-8" or "ISO-8859-1"


---

### MimeEncodedText(String)
- MimeEncodedText(text: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new MimeEncodedText with the given String as text, mime type of
      "text/plain;charset=UTF-8" and encoding of "UTF-8"


    **Parameters:**
    - text - text to be stored


---

## Method Details

### getEncoding()
- getEncoding(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the encoding of the text. Encoding is set at creation time and
      can't be changed afterwards


    **Returns:**
    - encoding of the text


---

### getMimeType()
- getMimeType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the mime type of the text. Mime type is set at creation time and
      can't be changed afterwards.


    **Returns:**
    - the MimeType of the text


---

### getText()
- getText(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the text. Text is set at creation time and can't be changed
      afterwards.


    **Returns:**
    - text stored


---


