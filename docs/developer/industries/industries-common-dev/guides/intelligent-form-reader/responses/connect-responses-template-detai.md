---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08dcd8caa26652b9c6f1b8eeb8208bb38b95758c4bc0a00e28efb2eaaf9efa4a
title: Template Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-template-detai.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-template-detai.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17b1164f289e52a59776b1f9d23687d1ae29463c7b40c4baea2cfefa8bd63d4e
products:
  - Industry Solutions
---

# Template Detail

Output representation of details of the OCR template.

| Property Name                  | Type                                                                                     | Description                                                                                                                                                                                                    | Filter Group and Version | Available Version |
| ------------------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `documentTypeId`               | String                                                                                   | ID of the document type associated with the OCR template.                                                                                                                                                      | Small, 55.0              | 55.0              |
| `name`                         | String                                                                                   | Name of the OCR template.                                                                                                                                                                                      | Small, 55.0              | 55.0              |
| `ocrSampleDocuments`           | [OCR Sample Document](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-sample-documen.md)[]                         | List of OCR sample documents associated with the OCR template.<br>Note: This is a sample document or a document type that's used as a reference while extracting and mapping information from a customer form. | Small, 55.0              | 55.0              |
| `ocrTargetObjectFieldMappings` | [OCR Target Object Field Mapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-target-object-field-mappin.md)[] | List of OCR target object field mappings in the OCR template.<br>Note: Specifies how information from a form field is mapped to fields in an object.                                                           | Small, 55.0              | 55.0              |
| `ocrTargetObjects`             | [OCR Target Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-target-objec.md)[]                             | List of OCR target objects associated with the OCR template.                                                                                                                                                   | Small, 55.0              | 55.0              |
| `ocrTemplateId`                | String                                                                                   | ID of the OCR template.                                                                                                                                                                                        | Small, 55.0              | 55.0              |
