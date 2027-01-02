---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb267d84b86a59c672bffd5b0db0cb9e8ea1038fdfe73b0311f0b2d2e0492568
title: OCR Template Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-ocr-template-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-template-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73cdfe18951f3fb895b29a44671929c2af8f2128446d3e0bb2044b6ba14f6668
products:
  - Industry Solutions
---

# OCR Template Output

Output representation of the details of an OCR template.

| Property Name      | Type                                                                                                    | Description                                               | Filter Group and Version | Available Version |
| ------------------ | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------ | ----------------- |
| `apiName`          | String                                                                                                  | Developer name of the OCR template.                       | Big, 55.0                | 55.0              |
| `documentTypeId`   | String                                                                                                  | ID of the document type associated with the OCR template. | Big, 55.0                | 55.0              |
| `name`             | String                                                                                                  | Name of the OCR template.                                 | Big, 55.0                | 55.0              |
| `ocrTargetObjects` | [OCR Target Object Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-target-object-output.md)[] | Details of the target objects.                            | Big, 55.0                | 55.0              |
| `ocrTemplateId`    | String                                                                                                  | ID of the OCR template record.                            | Big, 55.0                | 55.0              |
