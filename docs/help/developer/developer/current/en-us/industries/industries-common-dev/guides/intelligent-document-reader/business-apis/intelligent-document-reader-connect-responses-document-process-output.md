---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c45ac780b1a1c7b49e924963862d608b449ffeb92785054cb992b8e3d51325cc
title: Document Process Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-document-process-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-process-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5122be65bad6dc068c6fc24396073d0b8a02049a25520d7ba26ebd699093ffb0
products:
  - Industry Solutions
---

# Document Process Output

Output representation of the document process creation or update request.

- Response body example for POST

  - :
    
    ```nolang
    {
      "isSuccess": true,
      "message": "Account record was created.",
      "objectFieldList": {
        "objectFieldList": [
          {
            "fieldName": "Name",
            "fieldValue": "Robert Weber"
          },
          {
            "fieldName": "AccountNumber",
            "fieldValue": "1962550079"
          }
        ]
      },
      "ocrDocumentScanResultIdList": {
        "ocrDocumentScanResultIdList": [
          {
            "resultId": "0ixxx00000002t3AAA"
          }
        ]
      },
      "parentId": "001xx000003GeGFAA0"
    }
    ```

- Response body example for PATCH

  - :
    
    ```nolang
    {
      "isSuccess": true,
      "message": "Account record was updated.",
      "objectFieldList": {
        "objectFieldList": [
          {
            "fieldName": "Id",
            "fieldValue": "001xx000003GeGFAA0"
          },
          {
            "fieldName": "Name",
            "fieldValue": "Robert Weber"
          },
          {
            "fieldName": "AccountNumber",
            "fieldValue": "1962550079"
          }
        ]
      },
      "ocrDocumentScanResultIdList": {
        "ocrDocumentScanResultIdList": [
          {
            "resultId": "0ixxx00000002t3AAA"
          }
        ]
      },
      "parentId": "001xx000003GeGFAA0"
    }
    ```

| Property Name                  | Type                                                                                                          | Description                                                                             | Filter Group and Version | Available Version |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `code`                         | String                                                                                                        | The code returned by the create or update API request.                                  | Small, 55.0              | 55.0              |
| `conflictFieldList`            | [Document Conflict Field List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-conflict-field-list.md) | The list of fields in the target object that have conflicts.                            | Small, 55.0              | 55.0              |
| `isSuccess`                    | Boolean                                                                                                       | Indicates whether the create or update request is successful (`true`) or not (`false`). | Small, 55.0              | 55.0              |
| `message`                      | String                                                                                                        | The message of the create or update API request.                                        | Small, 55.0              | 55.0              |
| `objectFieldList`              | [Object Field List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-object-field-list.md)                       | The list of fields that are created or updated in the target object record.             | Small, 55.0              | 55.0              |
| `ocrDocumentScan​ResultIdList` | [OCR Document Scan Result List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-ocr-document-scan-resut-id.md)  | The list of the OCR document scan result record IDs.                                    | Small, 55.0              | 55.0              |
| `parentId`                     | String                                                                                                        | The ID of the target object in which the record is created or updated.                  | Small, 55.0              | 55.0              |
