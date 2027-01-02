---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 093b6c29631923f6a66c3c79175a5ebf52e39d1531c404b9f1182e0c1750d605
title: Trigger Text Extraction Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-trigger-text-extraction-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-trigger-text-extraction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce1935fdf609798556650a78626a29fcd9d36212a824ad011cdbb5b2e4c42219
products:
  - Industry Solutions
---

# Trigger Text Extraction Output

Output representation of the text extraction request on the most recent version of the document.

## JSON Example



```nolang
{
  "ocrDocumentScanResultInfos": [
    {
      "ocrDocumentScanResultId": "0ixRM0000004DY7",
      "pageNum": 1
    }
  ],
  "status": {
    "code": "POST_SUCCESS",
    "message": "API call has been executed Successfully."
  }
}
```

## Properties

| Property Name                | Type                                                                                 | Description                                                                           | Filter Group and Version | Available Version |
| ---------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `ocrDocumentScanResultInfos` | [OCR Document Scan Result Info](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-document-scan-result-inf.md)[] | Represents the details of the OCR document scan result.                               | Small, 55.0              | 55.0              |
| `status`                     | Status                                                                               | Indicates whether the OCR document scan result record is created successfully or not. | Small, 55.0              | 55.0              |
