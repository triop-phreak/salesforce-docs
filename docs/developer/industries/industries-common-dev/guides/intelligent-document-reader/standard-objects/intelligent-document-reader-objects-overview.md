---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69983791ebe8ab9739b812b30d1fcbf775f2571b1f03cbd48d8206d3b5b30e1c
title: Intelligent Document Reader Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66b1029a74758d992b77526942ad1693d389deec26d0f301b4ef90815026e550
products:
  - Industry Solutions
---

# Intelligent Document Reader Standard Objects

Use standard objects to create, update, and activate Intelligent Document Reader.

- **[OcrDocumentScanResult](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrdocumentscanresult.md)**

  Represents the details of the information extracted from the document. This object is available in API version 55.0 and later.

- **[OcrSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrsampledocument.md)**

  Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer document. This object is available in API version 55.0 and later.

- **[OcrSampleDocumentField](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrsampledocumentfield.md)**

  Represents the details of the field in a document whose value is extracted and mapped to a Salesforce object field. This object is available in API version 55.0 and later.

- **[OcrSampleDocumentPage](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrsampledocumentpage.md)**

  Represents the details of the fields that define a page in the OCR sample document. This object is available in API version 55.0 and later.

- **[OcrSampleDocumentPageItem](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrsampledocumentpageitem.md)**

  Represents details of items present on an OCR sample document page. This object is available in API version 56.0 and later.

- **[OcrTargetObject](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrtargetobject.md)**

  Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 55.0 and later.

- **[OcrTargetObjFieldMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrtargetobjectfieldmapping.md)**

  Represents the details of how information from a documentdocument field is mapped to fields in an object. This object is available in API version 55.0 and later.

- **[OcrTemplate](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrtemplate.md)**

  Represents the details of the mapping between the document and the Salesforce object using Intelligent Document Reader. This object is available in API version 55.0 and later.

- **[OcrTemplateSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrtemplatesampledocument.md)**

  Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 55.0 and later.

- **[Intelligent Document Reader Field on DocumentType](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-documenttype.md)**

  Standard and custom fields extend the standard DocumentType object for use in Intelligent Document Reader to represent information about document types for identity documents or other documents containing information that you want to extract.
