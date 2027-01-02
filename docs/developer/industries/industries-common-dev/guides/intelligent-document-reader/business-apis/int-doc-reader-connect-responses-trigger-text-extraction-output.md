---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30e1b184062b066fc5cb16ad0f39c32c6ea48fa18f1ae219e12935c67776f73f
title: Trigger Text Extraction Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/int-doc-reader-connect-responses-trigger-text-extraction-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/int-doc-reader-connect-responses-trigger-text-extraction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e02839c87313f57cb080c759f0c78f2470345e98f30d7d020065460755a48ad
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
    "code": "SUCCESS",
    "message": "API call has been executed Successfully."
  }
}
```

## Properties

| Property Name                | Type                                                                                                              | Description                                                                           | Filter Group and Version | Available Version |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `ocrDocumentScanResultInfos` | [OCR Document Scan Result Info](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-document-scan-result-info.md)[] | Represents the details of the OCR document scan result.                               | Small, 55.0              | 55.0              |
| `status`                     | Status                                                                                                            | Indicates whether the OCR document scan result record is created successfully or not. | Small, 55.0              | 55.0              |
