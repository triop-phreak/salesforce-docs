---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64cacf6c0443031ea018b64af662103e7128251be2ebf37944e16c3da5686735
title: DocumentReader Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/apex-namespace-documentreader.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-documentreader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9db9d39cd94b138a770264f780608027cb491e2f315a814816aa684980cd1d06
products:
  - Industry Solutions
---

# DocumentReader Namespace

The `DocumentReader` namespace contains classes for storing the output parameters of the Intelligent Document Reader flow actions. The Apex classes store text extracted from uploaded documents or based on one or more content document IDs and the active OCR template details.

The following are the classes in the `documentreader` namespace.

- **[AdditionalField Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/additionalfield/apex-class-documentreader-additionalfield.md#additionalfield-class)**

  This class contains the details of the fields that are created or updated in the target object.

- **[AdditionalFields Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/additionalfields/apex-class-documentreader-additionalfields.md#additionalfields-class)**

  This class contains a list of the fields of the target object.

- **[ExtractedValue Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/extractedvalue/apex-class-documentreader-extractedvalue.md#extractedvalue-class)**

  This class contains the value extracted from the document and its confidence score.

- **[KeyValue Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/keyvalue/apex-class-documentreader-keyvalue.md#keyvalue-class)**

  This class contains the details of the key-value pairs present in the document.

- **[OcrDocumentScanResult Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocrdocumentscanresult/apex-class-documentreader-ocrdocumentscanresult.md#ocrdocumentscanresult-class)**

  This class contains the OCR document scan result. It stores the OCR Document Scan Result ID and the page number of the extracted text.

- **[OcrDocumentScanResultDetail Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocrdocumentscanresultdetail/apex-class-documentreader-ocrdocumentscanresultdetail.md#ocrdocumentscanresultdetail-class)**

  This class contains the OCR document scan result details. It stores the OCR document scan result ID, key-value pairs present in the document, the page number of the extracted text, and status of the document scan result.

- **[OcrDocumentScanResultDetailsList Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocrdocumentscanresultdetailslist/apex-class-documentreader-ocrdocumentscanresultdetailslist.md#ocrdocumentscanresultdetailslist-class)**

  This class contains the parameters for the output of the Fetch Extracted Text invocable action.

- **[OcrDocumentScanResultsList Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocrdocumentscanresultslist/apex-class-documentreader-ocrdocumentscanresultslist.md#ocrdocumentscanresultslist-class)**

  This class contains the parameters for the output of the Initiate Text Extraction invocable action.

- **[OcrTargetObject Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocrtargetobject/apex-class-documentreader-ocrtargetobject.md#ocrtargetobject-class)**

  This class contains the details of the OCR target object that is associated with an OCR template.

- **[OcrTemplate Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocrtemplate/apex-class-documentreader-ocrtemplate.md#ocrtemplate-class)**

  This class contains the details of an OCR template.

- **[OcrTemplatesList Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocrtemplateslist/apex-class-documentreader-ocrtemplateslist.md#ocrtemplateslist-class)**

  This class contain the active OCR templates returned by the Fetch Active OCR Templates invocable action.

**See Also**

- [_Extend Your Industries Cloud with Common Features_: Sample Flow to Extract and Store Text in Records](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_complete_flow_actions.htm&type=5)
- [_Extend Your Industries Cloud with Common Features_: Flow Actions](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_flow_actions.htm&type=5)
