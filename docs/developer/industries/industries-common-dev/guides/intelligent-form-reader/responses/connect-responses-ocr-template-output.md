---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c74fa26bfd9676f74fedb0c4e45bf1519563351b61b2cce746786e061410d34
title: OCR Template Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-ocr-template-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-template-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34c821ab35729aa83cf09bc43499ce60b000a29d1b76f52819c7048485635e65
products:
  - Industry Solutions
---

# OCR Template Output

Output representation of the details of an OCR template.

| Property Name      | Type                                                                        | Description                                               | Filter Group and Version | Available Version |
| ------------------ | --------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------ | ----------------- |
| `apiName`          | String                                                                      | Developer name of the OCR template.                       | Big, 55.0                | 55.0              |
| `documentTypeId`   | String                                                                      | ID of the document type associated with the OCR template. | Big, 55.0                | 55.0              |
| `name`             | String                                                                      | Name of the OCR template.                                 | Big, 55.0                | 55.0              |
| `ocrTargetObjects` | [OCR Target Object Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-target-object-output.md)[] | Details of the target objects.                            | Big, 55.0                | 55.0              |
| `ocrTemplateId`    | String                                                                      | ID of the OCR template record.                            | Big, 55.0                | 55.0              |
