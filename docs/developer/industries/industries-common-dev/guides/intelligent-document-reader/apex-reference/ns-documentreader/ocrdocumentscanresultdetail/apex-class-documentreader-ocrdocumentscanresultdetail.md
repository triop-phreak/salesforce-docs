---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f63a351d60213ff66408e43974505601b6850ecd968e81b150249ead3e6006f
title: OcrDocumentScanResultDetail Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/ocrdocumentscanresultdetail/apex-class-documentreader-ocrdocumentscanresultdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-ocrdocumentscanresultdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d1973096c0b1153cadd8daf7ec7801d267fa8a221c36faf9ac0b17265203f90
products:
  - Industry Solutions
---

# OcrDocumentScanResultDetail Class

This class contains the OCR document scan result details. It stores the OCR document scan result ID, key-value pairs present in the document, the page number of the extracted text, and status of the document scan result.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[OcrDocumentScanResultDetail Properties](#ocrdocumentscanresultdetail-properties)**

## OcrDocumentScanResultDetail Properties

The following are properties for `OcrDocumentScanResultDetail`.

- **[keyValuePairs](#keyvaluepairs)**

  The key-value pairs present in document.

- **[ocrDocumentScanResultId](#ocrdocumentscanresultid)**

  The ID of the OCR document scan result.

- **[ocrService](#ocrservice)**

  The OCR service that’s used for document scan result.

- **[pageNumber](#pagenumber)**

  The page number of the document with which the OCR document scan result is associated.

- **[status](#status)**

  The status of the OCR document scan result.

### `keyValuePairs`

The key-value pairs present in document.

#### Signature

`public List<documentreader.KeyValue> keyValuePairs {get; set;}`


#### Property Value

Type: List\<[documentreader.KeyValue](https://developer.salesforce.com/docs/industries/industries-common-dev/keyvalue/apex-class-documentreader-keyvalue.md#keyvalue-class)>

### `ocrDocumentScanResultId`

The ID of the OCR document scan result.

#### Signature

`public String ocrDocumentScanResultId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `ocrService`

The OCR service that’s used for document scan result.

#### Signature

`public String ocrService {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `pageNumber`

The page number of the document with which the OCR document scan result is associated.

#### Signature

`public Integer pageNumber {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)

### `status`

The status of the OCR document scan result.

#### Signature

`public String status {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)
