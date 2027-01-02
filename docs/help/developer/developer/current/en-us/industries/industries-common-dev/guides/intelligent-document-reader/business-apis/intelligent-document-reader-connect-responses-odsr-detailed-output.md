---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f02e0f0f73d11669419cb90b79e045979d194e3e0606da2fa2e6f6853cb82f4
title: ODSR Detailed Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-odsr-detailed-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-odsr-detailed-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61aa684158c2476d4b2177bb3f6eb88bfc769bcc3ebc0ebe1625a36a186f7848
products:
  - Industry Solutions
---

# ODSR Detailed Output

Output representation of the OCR document scan result.

| Property Name               | Type                                                                                | Description                                                                                                                                                                                                                                                      | Filter Group and Version | Available Version |
| --------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `keyValuePairs`             | [Key Value Pair](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-key-value-pair.md)[] | Represents the key-value pairs present in document.                                                                                                                                                                                                              | Small, 55.0              | 55.0              |
| `ocrDocument​ScanResult​Id` | String                                                                              | ID of the OCR document scan result.                                                                                                                                                                                                                              | Small, 55.0              | 55.0              |
| `ocrService`                | String                                                                              | Name of the service that gets the extraction results.<br>Valid values are:<br><ul><li>`AMAZON_TEXTRACT`—Indicates AWS Document service.</li><li>`AMAZON_TEXTRACT_ANALYZED_ID`—Indicates AWS Analyze ID service.</li></ul>The default value is `AMAZON_TEXTRACT`. | Small, 58.0              | 58.0              |
| `pageNumber`                | Integer                                                                             | Page number of the document with which the OCR document scan result is associated.                                                                                                                                                                               | Small, 55.0              | 55.0              |
| `status`                    | String                                                                              | Status of the OCR document scan result.                                                                                                                                                                                                                          | Small, 55.0              | 55.0              |
