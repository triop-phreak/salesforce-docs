---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ac0b6dd70772aae5bac7df81059347a19b39877e92f4585aed1587249965101
title: OCR Document Scan Result Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-ocr-document-scan-result-inf.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-document-scan-result-inf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dc84575fa8cfd802a8ad6248e544a9f060f61e32cf29fd3044ab6d71af0d87a
products:
  - Industry Solutions
---

# OCR Document Scan Result Info

Output representation of the OCR document scan result.

## JSON Example



```nolang

  "ocrDocumentScanResultInfos": [
    {
      "ocrDocumentScanResultId": "0ixRM0000004DY7",
      "pageNum": 1
    }
  ]
```

## Properties

| Property Name             | Type    | Description                                   | Filter Group and Version | Available Version |
| ------------------------- | ------- | --------------------------------------------- | ------------------------ | ----------------- |
| `ocrDocumentScanResultId` | String  | ID of the OCR document scan result record.    | Small, 55.0              | 55.0              |
| `pageNum`                 | Integer | Page number for the OCR document scan result. | Small, 55.0              | 55.0              |
