---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c0ffe6b281b58d695792ce8879944114cbc4311ad3a82b23320f2df849a4d21
title: OCR Target Object Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-ocr-target-object-field-mappin.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-target-object-field-mappin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfb574680a75cfb027ba391e51cd453ccb61082a7ee2ecd0221b3de807d41a0b
products:
  - Industry Solutions
---

# OCR Target Object Field Mapping

Output representation of the OCR target object field mapping.

| Property Name           | Type                                                                     | Description                                                                                      | Filter Group and Version | Available Version |
| ----------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `documentField`         | [Document Field](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-document-fiel.md)                     | Details of the field in a form whose value is extracted and mapped to a Salesforce object field. | Small, 55.0              | 55.0              |
| `ocrTargetObjectFields` | [OCR Target Object Field](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-target-object-fiel.md)[] | List of OCR target object fields in the OCR template.                                            | Small, 55.0              | 55.0              |
