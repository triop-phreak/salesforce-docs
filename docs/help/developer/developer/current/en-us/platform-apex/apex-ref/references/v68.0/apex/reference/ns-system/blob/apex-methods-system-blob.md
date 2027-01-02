---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10ebb3949dbde18bef536f9aafce505cefb7ec065646eabc9c07ec8673707823
title: Blob Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/blob/apex-methods-system-blob.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-blob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0283feb8e50dc4b69dec68d96dc4f56e6e45ea4df58c179146cf6aa97ca2a547
products:
  - Salesforce Platform
---

# Blob Class

Contains methods for the Blob primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Salesforce supports Blob manipulation only with Apex class methods that are supplied by Salesforce. For more information on Blobs, see [Primitive Data Types](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

## Blob Methods

The following are methods for `Blob`.

-   **[size()](#size)**  


    Returns the number of bytes in the Blob.

-   **[toPdf(stringToConvert)](#topdfstringtoconvert)**  


    Creates a binary object out of the given string, encoding it as a PDF file.

-   **[toString()](#tostring)**  


    Casts the Blob into a String.

-   **[valueOf(stringToBlob)](#valueofstringtoblob)**  


    Casts the specified String to a Blob.


### size()

Returns the number of bytes in the Blob.

#### Signature

`public Integer size()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
String myString = 'StringToBlob';
Blob myBlob = Blob.valueof(myString);
Integer size = myBlob.size();
```

### toPdf(stringToConvert)

Creates a binary object out of the given string, encoding it as a PDF file.

#### Signature

`public static Blob toPdf(String stringToConvert)`



#### Parameters

-   **_stringToConvert_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Blob](#blob-class)

#### Usage

`Blob.toPDF(stringToConvert)` works with any string value. Since the Spring ’26 release, `Blob.toPDF()` uses the same PDF rendering service as Visualforce.

See [Render a Visualforce Page as a PDF File](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_output_pdf_renderas.htm) for details of the improved PDF rendering service, including considerations and limitations for rendering PDF files.

The Visualforce PDF rendering service expands the range of fonts available, and includes a multibyte-capable font. The default font is `serif`, which is a change from the default `sans-serif` used by `Blob.toPDF()`. See [Fonts Available When Using Visualforce PDF Rendering](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_output_pdf_supported_fonts.htm).

#### Example


```apex
String pdfContent = 'This is a test string';
Account a = new account(name = 'test');
insert as user a;
Attachment attachmentPDF = new Attachment();
attachmentPdf.parentId = a.id;
attachmentPdf.name = a.name + '.pdf';
attachmentPdf.body = Blob.toPDF(pdfContent);
insert as user attachmentPDF;
```

### toString()

Casts the Blob into a String.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String myString = 'StringToBlob';
Blob myBlob = Blob.valueof(myString);
Assert.areEqual('StringToBlob', myBlob.toString());
```

### valueOf(stringToBlob)

Casts the specified String to a Blob.

#### Signature

`public static Blob valueOf(String stringToBlob)`



#### Parameters

-   **_stringToBlob_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Blob](#blob-class)

#### Example


```apex
String myString = 'StringToBlob';
Blob myBlob = Blob.valueof(myString);
```

