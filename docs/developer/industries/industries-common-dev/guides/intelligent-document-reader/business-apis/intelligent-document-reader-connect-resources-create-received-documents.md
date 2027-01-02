---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8882f3d81c78373e39f78fb119638ab8d36eadee62eaa5982d46b4972195f406
title: Record Creation with Received Documents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-resources-create-received-documents.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-resources-create-received-documents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bb2fbbb880fa27160243fb9641db0cedf1db42d1c42ec6bf1f1da27718c445f
products:
  - Industry Solutions
---

# Record Creation with Received Documents

Create records in Salesforce objects using a document based on a received document record.

## Resource



```nolang
/connect/form-reader/receivedDocuments/${receivedDocumentId}/record
```

## Resource Example



```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/connect​/form-reader/receivedDocuments/0ioxx0000000001AAA/record
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### Root XML tag

`<DocumentProcessInput>`

### JSON Example



```nolang
{
  "objectApiName": "Account",
  "documentTypeId": "0dexx0000000001",
  "overrideConfidenceScoreThreshold": 50,
  "ignoreFieldValueConflict": false,
  "fieldsWithoutConflictList": {
    "noConflictFields": [
      {
        "field": "name"
      },
      {
        "field": "accountnumber"
      }
    ]
  },
  "additionalFields": {
    "additionalFieldMap": {
      "AccountNumber": "9090909"
    }
  }
  "templateApiName": "sample_template"
}
```

### Properties

| Name                                | Type                                                                                                       | Description                                                                                                                                                                                                 | Required or Optional | Available Version |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `additionalFields`                  | Map\<String, Object>                                                                                       | List of additional fields that you want to create or update in the target object and which are not present in the Intelligent Document Reader field mappings.                                               | Optional             | 55.0              |
| `attachDocument`                    | Boolean                                                                                                    | Indicates whether to automatically create the DocumentChecklistItem (DCI) and ContentDocumentLink records to link the document to the target object (`true`) or not (`false`).<br>Default value is `false`. | Optional             | 55.0              |
| `documentTypeId`                    | String                                                                                                     | ID of the document type for the document checklist item.                                                                                                                                                    | Optional             | 55.0              |
| `fieldsWithout​ConflictList`        | [Fields Without Conflict Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-requests-fields-without-conflict.md)[] | List of fields that must not have any conflicts for the record creation or update process.                                                                                                                  | Optional             | 55.0              |
| `ignoreFieldValue​Conflict`         | Boolean                                                                                                    | Indicates whether to ignore conflicts in OCR (`true`) or not (`false`).<br>Default value is `false`.                                                                                                        | Optional             | 55.0              |
| `linkedObjectId`                    | String                                                                                                     | ID of the linked object record.                                                                                                                                                                             | Optional             | 55.0              |
| `objectApiName`                     | String                                                                                                     | API name of the target object in which you want to create or update a record.                                                                                                                               | Optional             | 55.0              |
| `overrideConfidence​ScoreThreshold` | Integer                                                                                                    | Conflict confidence score threshold value for the extracted value.<br>Note: The value of this field overrides the confidence score threshold value set on the user interface.                               | Optional             | 55.0              |
| `recordTypeId`                      | String                                                                                                     | ID of the record type of the target object.                                                                                                                                                                 | Optional             | 55.0              |
| `templateApiName`                   | String                                                                                                     | API name of the document template to retrieve.                                                                                                                                                              | Optional             | 59.0              |

## Response Body for POST

[Document Process Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-process-output.md)
