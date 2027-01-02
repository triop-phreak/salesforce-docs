---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cab668fd73596a10b0d5a04fc7371fa189871bbd5fadc3aad2d9f1cdc82ef611
title: Document Extraction Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-document-extraction-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-extraction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c977c9ff3c1b05fa66c6424488ea04163a29556f941e73edb44099017a09130
products:
  - Industry Solutions
---

# Document Extraction Output

Output representation of the status and details of the OCR document scan result.

## JSON Example



```nolang
{
  "ocrDocumentScanResults": [
    {
      "keyValuePairs": [
        {
          "key": {
            "confidence": 23,
            "polygon": [
              {
                "xCoordinate": 0.6499073505401611,
                "yCoordinate": 0.8838216662406921
              },
              {
                "xCoordinate": 0.694475531578064,
                "yCoordinate": 0.8838216662406921
              },
              {
                "xCoordinate": 0.694475531578064,
                "yCoordinate": 0.8919549584388733
              },
              {
                "xCoordinate": 0.6499073505401611,
                "yCoordinate": 0.8919549584388733
              }
            ],
            "text": "Cat. No."
          },
          "value": {
            "confidence": 23,
            "polygon": [
              {
                "xCoordinate": 0.6966586112976074,
                "yCoordinate": 0.8839852809906006
              },
              {
                "xCoordinate": 0.7384559512138367,
                "yCoordinate": 0.8839852809906006
              },
              {
                "xCoordinate": 0.7384559512138367,
                "yCoordinate": 0.8920071125030518
              },
              {
                "xCoordinate": 0.6966586112976074,
                "yCoordinate": 0.8920071125030518
              }
            ],
            "text": "11862M"
          }
        }
      ],
      "ocrDocumentScanResultId": "0ixRM0000004DPl",
      "ocrService": "AMAZON_TEXTRACT",
      "pageNumber": 1,
      "status": "SUCCESS"
    }
  ],
  "status": {
    "code": "SUCCESS",
    "message": "API call has been executed successfully."
  }
}
```

## Properties

| Property Name               | Type                                                                                            | Description                                                                                                 | Filter Group and Version | Available Version |
| --------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `ocr​Document​Scan​Results` | [ODSR Detailed Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-odsr-detailed-output.md)[] | Represents the details of the OCR document scan result.                                                     | Small, 55.0              | 55.0              |
| `status`                    | Status                                                                                          | Indicates whether the request succeeded or failed, and in the case of failure, it also provides the reason. | Small, 55.0              | 55.0              |
