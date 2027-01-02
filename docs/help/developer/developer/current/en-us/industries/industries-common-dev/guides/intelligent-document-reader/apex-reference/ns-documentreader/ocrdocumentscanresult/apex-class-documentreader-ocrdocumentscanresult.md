---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d812c67e1ddad9269e667831519e93c7cc22917c0cfabceb219e5dc7f8ca63a4
title: OcrDocumentScanResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/ocrdocumentscanresult/apex-class-documentreader-ocrdocumentscanresult.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-ocrdocumentscanresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcc5b7ac46faeaf6b44ca1333c59dde770ee6b5b8ca9006238a61cf801ea7ca2
products:
  - Industry Solutions
---

# OcrDocumentScanResult Class

This class contains the OCR document scan result. It stores the OCR Document Scan Result ID and the page number of the extracted text.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[OcrDocumentScanResult Properties](#ocrdocumentscanresult-properties)**

## OcrDocumentScanResult Properties

The following are properties for `OcrDocumentScanResult`.

- **[ocrDocumentScanResultId](#ocrdocumentscanresultid)**

  The ID of the OCR document scan result.

- **[pageNumber](#pagenumber)**

  The page number of the document with which the OCR document scan result is associated.

### `ocrDocumentScanResultId`

The ID of the OCR document scan result.

#### Signature

`public String ocrDocumentScanResultId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `pageNumber`

The page number of the document with which the OCR document scan result is associated.

#### Signature

`public Integer pageNumber {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)
