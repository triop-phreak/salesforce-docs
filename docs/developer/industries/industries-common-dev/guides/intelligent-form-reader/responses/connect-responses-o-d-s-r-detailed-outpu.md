---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fed0d37d47ae3c05159efff4c1ebbb5f68e99966b60024c6bd3ed48f8aff617
title: ODSR Detailed Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-o-d-s-r-detailed-outpu.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-o-d-s-r-detailed-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cadee96ac434fa898c80f83ac72f1aa0ab06d76e8aa175e06b9dc767e3b4a0f8
products:
  - Industry Solutions
---

# ODSR Detailed Output

Output representation of the OCR document scan result.

| Property Name             | Type                                                   | Description                                                                                                                                                                                                                                                      | Filter Group and Version | Available Version |
| ------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `keyValuePairs`           | [Key Value Pair](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-key-value-pai.md)[] | Represents the key-value pairs present in document.                                                                                                                                                                                                              | Small, 55.0              | 55.0              |
| `ocrDocumentScanResultId` | String                                                 | ID of the OCR document scan result.                                                                                                                                                                                                                              | Small, 55.0              | 55.0              |
| `ocrService`              | String                                                 | Name of the service that gets the extraction results.<br>Valid values are:<br><ul><li>`AMAZON_TEXTRACT`—Indicates AWS Document service.</li><li>`AMAZON_TEXTRACT_ANALYZED_ID`—Indicates AWS Analyze ID service.</li></ul>The default value is `AMAZON_TEXTRACT`. | Small, 58.0              | 58.0              |
| `pageNumber`              | Integer                                                | Page number of the document with which the OCR document scan result is associated.                                                                                                                                                                               | Small, 55.0              | 55.0              |
| `status`                  | String                                                 | Status of the OCR document scan result.                                                                                                                                                                                                                          | Small, 55.0              | 55.0              |
