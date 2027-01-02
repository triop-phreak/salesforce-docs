---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d5c359e28ca275804c4cab7367dfaf3ebe97dc2c13abb539a50bede8d124e22
title: Record Update with Content Documents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-resources-update-content-documents.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-resources-update-content-documents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a9121a2ff3fd499062731640fd87c84bf092ebbb3b2fe87077bc3ccc182d2b0
products:
  - Industry Solutions
---

# Record Update with Content Documents

Update an existing record in a Salesforce object using a document based on a content document record.

## Resource



```nolang
/connect/form-reader/contentDocuments/CONTENT_DOCUMENT_ID/record/TARGET_RECORD_ID
```

## Resource Example



```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/connect​/form-reader/contentDocuments/CONTENT_DOCUMENT_ID/record/TARGET_RECORD_ID
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

PATCH

## Request Body for PATCH

### Root XML tag

`<DocumentProcessInput>`

### JSON Example



```nolang
{
  "documentTypeId": "0dexx0000000001",
  "overrideConfidenceScoreThreshold": 100,
  "ignoreFieldValueConflict": false,
  "attachDocument": true,
  "fieldsWithoutConflictList": {
    "noConflictFields": [
      {
        "field": "name"
      },
      {
        "field": "accountnumber"
      }
    ]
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

## Response Body for PATCH

[Document Process Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-process-output.md)
