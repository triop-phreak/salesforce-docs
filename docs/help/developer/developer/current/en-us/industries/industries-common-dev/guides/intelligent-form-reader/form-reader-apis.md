---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6e58310370f970d4a0a85b3657abecbc9e7a95e758db9eebb56836c3f27a3e7
title: Intelligent Form Reader Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/form-reader-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bac6f8765b7e3db4ad63a247e36bf0be26aa20cfe6c8bbced494dc6297cd978f
products:
  - Industry Solutions
---

# Intelligent Form Reader Business APIs

Use the Intelligent Form Reader Business APIs to read the mapping details of the extracted text that is stored in a Salesforce object. Intelligent Form reader uses optical character recognition to automatically extract data from documents. You specify the kind of form you are getting data from, then map fields in the form to the appropriate fields in the Salesfore objects.

## Available Resources

| Resource                                                                                                                                                                                | Description                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`connect/form-reader/mapping`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-form-reader-mapping.md)                                                                                         | Retrieve the mappings between the values of the keys extracted from the document to the Salesforce object fields with respect to a given template.                                                                                  |
| [`/connect/form-reader/contentDocuments/${contentDocumentId}​/ocrTemplates/${ocrTemplateId}/targetObjectFieldMappings`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-ocr-mapping-details.md) | Retrieve mapping between the values of the keys extracted from the document with respect to an OCR template.                                                                                                                        |
| [`/connect/form-reader/ocrTemplates`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-get-ocr-templates.md)                                                                                     | Retrieve a list of active OCR templates.                                                                                                                                                                                            |
| [`/connect/form-reader/ocrTemplates/${ocrTemplateId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-get-ocr-template-details.md)                                                             | Retrieve the details of an active OCR template by the template ID.                                                                                                                                                                  |
| [`/connect/form-reader/contentDocuments/${contentDocumentId}​/ocrDocumentScanResults`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-extraction-of-content-doc.md)                            | Retrieve details of the extracted key-value pairs for a document from the latest version of the OCR document scan result. Create an OCR document scan result record using the extracted text from the latest version of a document. |
| [`/connect/form-reader/contentDocuments​/${contentDocumentId}/record`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-create-content-documents.md)                                             | Create records in Salesforce objects using a document based on a content document record.                                                                                                                                           |
| [`/connect/form-reader/contentDocuments​/${contentDocumentId}/record/${targetRecordId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-update-content-documents.md)                           | Update an existing record in a Salesforce object using a document based on a content document record.                                                                                                                               |
| [`/connect/form-reader/receivedDocuments​/${receivedDocumentId}/record`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-create-received-documents.md)                                          | Create records in Salesforce objects using a document based on a received document record.                                                                                                                                          |
| [`/connect/form-reader/receivedDocuments​/${receivedDocumentId}/record/${targetRecordId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/form-reader/connect-resources-update-received-documents.md)                        | Update an existing record in a Salesforce object using a document based on a received document record.                                                                                                                              |

- **[REST Reference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-apis-rest-references.md)**

  You can access Intelligent Form Reader APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.
