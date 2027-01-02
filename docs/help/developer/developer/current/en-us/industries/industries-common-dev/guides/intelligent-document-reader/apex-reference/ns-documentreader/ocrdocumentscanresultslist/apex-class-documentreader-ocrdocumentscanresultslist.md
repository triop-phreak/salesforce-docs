---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e510a63f60f997b4faad3eefee792712eba7fd4cfb584c344fc44f092239851d
title: OcrDocumentScanResultsList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/ocrdocumentscanresultslist/apex-class-documentreader-ocrdocumentscanresultslist.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-ocrdocumentscanresultslist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b08e46e5729bf3fe14bf0b6d09293dbde52f9e1f8d02ebe502600d0f8c1d1ea
products:
  - Industry Solutions
---

# OcrDocumentScanResultsList Class

This class contains the parameters for the output of the Initiate Text Extraction invocable action.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[OcrDocumentScanResultsList Properties](#ocrdocumentscanresultslist-properties)**

## OcrDocumentScanResultsList Properties

The following are properties for `OcrDocumentScanResultsList`.

- **[ocrDocumentScanResults](#ocrdocumentscanresults)**

  List of the OCR document scan results.

### `ocrDocumentScanResults`

List of the OCR document scan results.

#### Signature

`public List<documentreader.OcrDocumentScanResult> ocrDocumentScanResults {get; set;}`


#### Property Value

Type: List\<[documentreader.OcrDocumentScanResult](https://developer.salesforce.com/docs/industries/industries-common-dev/ocrdocumentscanresult/apex-class-documentreader-ocrdocumentscanresult.md#ocrdocumentscanresult-class)>
