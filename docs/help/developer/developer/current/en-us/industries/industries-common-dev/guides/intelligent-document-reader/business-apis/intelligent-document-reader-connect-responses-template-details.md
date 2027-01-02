---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38deb66f96ba8c659f57212fb0ab4925838d7993b78727b8426a16268fea996b
title: Template Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-template-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-template-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d5175388961df4b2abafe401e6732e7179d4f006f288b0c23ea6ad28ec69ad4
products:
  - Industry Solutions
---

# Template Detail

Output representation of details of the OCR template.

| Property Name                  | Type                                                                                                     | Description                                                                                                                                                                                                    | Filter Group and Version | Available Version |
| ------------------------------ | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `documentTypeId`               | String                                                                                                   | ID of the document type associated with the OCR template.                                                                                                                                                      | Small, 55.0              | 55.0              |
| `name`                         | String                                                                                                   | Name of the OCR template.                                                                                                                                                                                      | Small, 55.0              | 55.0              |
| `ocrSampleDocuments`           | [OCR Sample Document](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-sample-document.md)[]            | List of OCR sample documents associated with the OCR template.<br>Note: This is a sample document or a document type that's used as a reference while extracting and mapping information from a customer form. | Small, 55.0              | 55.0              |
| `ocrTargetObjectFieldMappings` | [OCR Target Object Field Mapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/int-doc-reader-connect-responses-ocr-target-object-field-mapping.md)[] | List of OCR target object field mappings in the OCR template.<br>Note: Specifies how information from a form field is mapped to fields in an object.                                                           | Small, 55.0              | 55.0              |
| `ocrTargetObjects`             | [OCR Target Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-target-object.md)[]                | List of OCR target objects associated with the OCR template.                                                                                                                                                   | Small, 55.0              | 55.0              |
| `ocrTemplateId`                | String                                                                                                   | ID of the OCR template.                                                                                                                                                                                        | Small, 55.0              | 55.0              |
