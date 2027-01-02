---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd26c1ee78574d8a04570215b68b40cb5a96e7a5a1ef8614a8a221e84cf7dc5
title: OCR Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/tooling-api/intelligent-document-reader-tooling-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08d2aadb4f7dc4ae3c46443d178dfd3234091da6d5ff3d4b141cf4d7a20062ac
products:
  - Industry Solutions
---

# OCR Tooling API Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see **[Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)**.

- **[OcrSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-sampledocument.md)**

  Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer document. This object is available in API version 55.0 and later.

- **[OcrSampleDocumentField](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-sampledocumentfield.md)**

  Represents the details of the field in a document whose value is extracted and mapped to a Salesforce object field. This object is available in API version 55.0 and later.

- **[OcrSampleDocumentPage](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-sampledocumentpage.md)**

  Represents a collection of fields that define a page in the OCR sample document. This object is available in API version 55.0 and later.

- **[OcrSampleDocumentPageItem](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocrsampledocumentpageitem.md)**

  Represents details of items present on an OCR sample document page. This object is available in API version 56.0 and later.

- **[OcrTargetObject](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-target-object.md)**

  Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 55.0 and later.

- **[OcrTargetObjFieldMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-targetobjfieldmapping.md)**

  Represents the details of how information from a document field is mapped to fields in an object. This object is available in API version 55.0 and later.

- **[OcrTemplate](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-template.md)**

  Represents the details of the mapping between a document and a Salesforce object using Intelligent Document Reader. This object is available in API version 55.0 and later.

- **[OcrTemplateSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-templatesampledocument.md)**

  Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 55.0 and later.
