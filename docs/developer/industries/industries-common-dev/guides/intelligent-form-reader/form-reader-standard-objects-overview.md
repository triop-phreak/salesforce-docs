---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2424140e597e7393f4d315369c1f8cf08da3c20a8acf0e428f06c366eb89ac9c
title: Intelligent Form Reader Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/form-reader-standard-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-standard-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17d3f9f68447b9e6d6a5652530b298dd8c1c58dd419d73e3e6f298b3fb1e68b1
products:
  - Industry Solutions
---

# Intelligent Form Reader Standard Objects

Use standard objects to create, update, and activate intelligent form reader.

- **[OcrDocumentScanResult](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrdocumentscanresult.md)**

  Represents the details of the information extracted from the document. This object is available in API version 50.0 and later.

- **[OcrSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrsampledocument.md)**

  Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer document. This object is available in API version 50.0 and later.

- **[OcrSampleDocumentField](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrsampledocumentfield.md)**

  Represents the details of the field in a document whose value is extracted and mapped to a Salesforce object field. This object is available in API version 50.0 and later.

- **[OcrSampleDocumentPage](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrsampledocumentpage.md)**

  Represents the details of the fields that define a page in the OCR sample document. This object is available in API version 52.0 and later.

- **[OcrSampleDocumentPageItem](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrsampledocumentpageitem.md)**

  Represents details of items present on an OCR sample document page. This object is available in API version 56.0 and later.

- **[OcrTargetObject](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrtargetobject.md)**

  Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 50.0 and later.

- **[OcrTargetObjFieldMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrtargetobjfieldmapping.md)**

  Represents the details of how information from a document field is mapped to fields in an object. This object is available in API version 50.0 and later.

- **[OcrTemplate](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrtemplate.md)**

  Represents the details of the mapping between the document and the Salesforce object using Einstein Form Reader. This object is available in API version 50.0 and later.

- **[OcrTemplateSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-ocrtemplatesampledocument.md)**

  Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 50.0 and later.

- **[Intelligent Form Reader Field on DocumentType](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/industries-einstein-objects-documenttype.md)**

  Standard and custom fields extend the standard DocumentType object for use in Intelligent Form Reader to represent information about document types for identity documents or other documents with information that you want to extract. This field is available in API version 57.0 and later.
