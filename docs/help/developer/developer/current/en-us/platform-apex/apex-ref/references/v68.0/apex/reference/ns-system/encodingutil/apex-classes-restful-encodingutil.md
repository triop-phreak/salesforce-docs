---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f2e84aeda1144d945e92f612021f4748f9756f7a2a041d71424dfe78f4cecbc
title: EncodingUtil Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/encodingutil/apex-classes-restful-encodingutil.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-restful-encodingutil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5686cb0f02271f3e822d54efd8b010871a8ed77816c766ae56d4b44fddc1fcac
products:
  - Salesforce Platform
---

# EncodingUtil Class

Use the methods in the `EncodingUtil` class to encode and decode URL strings, and convert strings to hexadecimal format.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

**note:** You cannot use the EncodingUtil methods to move documents with non-ASCII characters to Salesforce. You can, however, download a document from Salesforce. To do so, query the ID of the document using the API `query` call, then request it by ID.

## EncodingUtil Methods

The following are methods for `EncodingUtil`. All methods are static.

-   **[base64Decode(inputString)](#base64decodeinputstring)**  


    Converts a Base64-encoded String to a Blob representing its normal form.

-   **[base64Encode(inputBlob)](#base64encodeinputblob)**  


    Converts a Blob to an unencoded String representing its normal form.

-   **[convertFromHex(inputString)](#convertfromhexinputstring)**  


    Converts the specified hexadecimal (base 16) string to a Blob value and returns this Blob value.

-   **[convertToHex(inputBlob)](#converttohexinputblob)**  


    Returns a hexadecimal (base 16) representation of the _inputBlob_. This method can be used to compute the client response (for example, HA1 or HA2) for HTTP Digest Authentication (RFC2617).

-   **[urlDecode(inputString, encodingScheme)](#urldecodeinputstring-encodingscheme)**  


    Decodes a string in `application/x-www-form-urlencoded` format using a specific encoding scheme, for example “UTF-8.”

-   **[urlEncode(inputString, encodingScheme)](#urlencodeinputstring-encodingscheme)**  


    Encodes a string into the `application/x-www-form-urlencoded` format using a specific encoding scheme, for example “UTF-8.”


### base64Decode(inputString)

Converts a Base64-encoded String to a Blob representing its normal form.

#### Signature

`public static Blob base64Decode(String inputString)`



#### Parameters

-   **_inputString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

### base64Encode(inputBlob)

Converts a Blob to an unencoded String representing its normal form.

#### Signature

`public static String base64Encode(Blob inputBlob)`



#### Parameters

-   **_inputBlob_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### convertFromHex(inputString)

Converts the specified hexadecimal (base 16) string to a Blob value and returns this Blob value.

#### Signature

`public static Blob convertFromHex(String inputString)`



#### Parameters

-   **_inputString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The hexadecimal string to convert. The string can contain only valid hexadecimal characters (0-9, a-f, A-F) and must have an even number of characters.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Usage

Each byte in the Blob is constructed from two hexadecimal characters in the input string.

The `convertFromHex` method throws the following exceptions.

-   `NullPointerException` — the _inputString_ is `null`.
-   `InvalidParameterValueException` — the _inputString_ contains invalid hexadecimal characters or doesn’t contain an even number of characters.

#### Example


```apex
Blob blobValue = EncodingUtil.convertFromHex('4A4B4C');
Assert.areEqual('JKL', blobValue.toString());
```

### convertToHex(inputBlob)

Returns a hexadecimal (base 16) representation of the _inputBlob_. This method can be used to compute the client response (for example, HA1 or HA2) for HTTP Digest Authentication (RFC2617).

#### Signature

`public static String convertToHex(Blob inputBlob)`



#### Parameters

-   **_inputBlob_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### urlDecode(inputString, encodingScheme)

Decodes a string in `application/x-www-form-urlencoded` format using a specific encoding scheme, for example “UTF-8.”

#### Signature

`public static String urlDecode(String inputString, String encodingScheme)`



#### Parameters

-   **_inputString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_encodingScheme_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

This method uses the supplied encoding scheme to determine which characters are represented by any consecutive sequence of the form `\"%xy\"`. For more information about the format, see [The form-urlencoded Media Type](http://www.w3.org/MarkUp/html-spec/html-spec_8.html#SEC8.2.1) in *Hypertext Markup Language - 2.0*.

### urlEncode(inputString, encodingScheme)

Encodes a string into the `application/x-www-form-urlencoded` format using a specific encoding scheme, for example “UTF-8.”

#### Signature

`public static String urlEncode(String inputString, String encodingScheme)`



#### Parameters

-   **_inputString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_encodingScheme_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

The rules that apply when the method encodes a string:

-   These characters remain the same:

    -   Alphanumeric characters A - Z, a - z, and 0 -9.
    -   Special characters dot (.), hyphen (-), asterisk (\*), and under score (\_).
-   The space character is converted to a plus sign (+).
-   All other characters are unsafe. This method uses the supplied encoding scheme to obtain the bytes for unsafe characters. For more information about the format, see [The form-urlencoded Media Type](https://www.w3.org/MarkUp/html-spec/html-spec_8.html#SEC8.2.1) in *Hypertext Markup Language - 2.0*.

#### Example


```apex
String encoded = EncodingUtil.urlEncode(url, 'UTF-8');
```

Here, *url* is a placeholder value.

