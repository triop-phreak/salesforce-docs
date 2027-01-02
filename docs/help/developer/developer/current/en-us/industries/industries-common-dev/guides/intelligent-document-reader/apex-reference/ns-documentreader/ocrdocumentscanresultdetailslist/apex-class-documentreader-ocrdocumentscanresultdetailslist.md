---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62ba3a1ecec17f48e601a76b128b925d8157d5c873d6ced6c9eaf53611ade097
title: OcrDocumentScanResultDetailsList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/ocrdocumentscanresultdetailslist/apex-class-documentreader-ocrdocumentscanresultdetailslist.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-ocrdocumentscanresultdetailslist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a666ebeceda4a5052d4e5287cc9b9385b55cb8577eb9c4c210a7d747bf5868f
products:
  - Industry Solutions
---

# OcrDocumentScanResultDetailsList Class

This class contains the parameters for the output of the Fetch Extracted Text invocable action.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[OcrDocumentScanResultDetailsList Properties](#ocrdocumentscanresultdetailslist-properties)**

## OcrDocumentScanResultDetailsList Properties

The following are properties for `OcrDocumentScanResultDetailsList`.

- **[ocrDocumentScanResultDetails](#ocrdocumentscanresultdetails)**

  List of the OCR document scan result details.

### `ocrDocumentScanResultDetails`

List of the OCR document scan result details.

#### Signature

`public List<documentreader.OcrDocumentScanResultDetail> ocrDocumentScanResultDetails {get; set;}`


#### Property Value

Type: List\<[documentreader.OcrDocumentScanResultDetail](https://developer.salesforce.com/docs/industries/industries-common-dev/ocrdocumentscanresultdetail/apex-class-documentreader-ocrdocumentscanresultdetail.md#ocrdocumentscanresultdetail-class)>
