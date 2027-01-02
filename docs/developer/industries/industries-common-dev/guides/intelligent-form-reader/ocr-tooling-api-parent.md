---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad150d108b35c7ab5fa674769238e26acee201a9d548066ecbe4df2838acda0
title: Intelligent Form Reader Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/ocr-tooling-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocr-tooling-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d99cd1bac37f280b0fad4e8dd493a3df1c89727a9d501116d925798b8e9643b
products:
  - Industry Solutions
---

# Intelligent Form Reader Tooling API Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see **[Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)**.

- **[OcrSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrsampledocument.md)**

  Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer document. This object is available in API version 52.0 and later.

- **[OcrSampleDocumentField](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrsampledocumentfield.md)**

  Represents the details of the field in a document whose value is extracted and mapped to a Salesforce object field. This object is available in API version 52.0 and later.

- **[OcrSampleDocumentPage](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrsampledocumentpage.md)**

  Represents a collection of fields that define a page in the OCR sample document. This object is available in API version 52.0 and later.

- **[OcrSampleDocumentPageItem](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrsampledocumentpageitem.md)**

  Represents details of items present on an OCR sample document page. This object is available in API version 56.0 and later.

- **[OcrTargetObject](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrtargetobject.md)**

  Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 52.0 and later.

- **[OcrTargetObjFieldMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrtargetobjfieldmapping.md)**

  Represents the details of how information from a document field is mapped to fields in an object. This object is available in API version 52.0 and later.

- **[OcrTemplate](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrtemplate.md)**

  Represents the details of the mapping between a document and a Salesforce object using Intelligent Form Reader. This object is available in API version 52.0 and later.

- **[OcrTemplateSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-api/tooling-api-objects-ocrtemplatesampledocument.md)**

  Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 52.0 and later.
