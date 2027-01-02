---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 739acd5e689bdfee482ac9df1780abfaaf1c231997efc12088b513b3fc1f2bd4
title: Record Creation with Content Documents (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/resources/form-reader/connect-resources-create-content-documents.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-create-content-documents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73115e8abf00d549afcb35b186b27377b254a33e380a7b5c43c92d48805ac5c8
products:
  - Industry Solutions
---

# Record Creation with Content Documents (POST)

Create records in Salesforce objects using a document based on a content document record.

## Resource



```nolang
/connect/form-reader/contentDocuments/${contentDocumentId}/record
```

The {contentDocumentId} parameter is the ID of the content document.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect​/form-reader/contentDocuments/069xx0000004D1sAAE/record
```

{yourInstance} is the domain name of your Salesforce instance.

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

| Name                                | Type                                                                                          | Description                                                                                                                                                                                                 | Required or Optional | Available Version |
| ----------------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `additionalFields`                  | Map\<String, Object>                                                                          | List of additional fields that you want to create or update in the target object and which are not present in the Intelligent Form Reader field mappings.                                                   | Optional             | 55.0              |
| `attachDocument`                    | Boolean                                                                                       | Indicates whether to automatically create the DocumentChecklistItem (DCI) and ContentDocumentLink records to link the document to the target object (`true`) or not (`false`).<br>Default value is `false`. | Optional             | 55.0              |
| `documentTypeId`                    | String                                                                                        | ID of the document type for the document checklist item.                                                                                                                                                    | Optional             | 55.0              |
| `fieldsWithout​ConflictList`        | [Fields Without Conflict Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-fields-without-conflict.md)[] | List of fields that must not have any conflicts for the record creation or update process.                                                                                                                  | Optional             | 55.0              |
| `ignoreFieldValue​Conflict`         | Boolean                                                                                       | Indicates whether to ignore conflicts in OCR (`true`) or not (`false`).<br>Default value is `false`.                                                                                                        | Optional             | 55.0              |
| `linkedObjectId`                    | String                                                                                        | ID of the linked object record.                                                                                                                                                                             | Optional             | 55.0              |
| `objectApiName`                     | String                                                                                        | API name of the target object in which you want to create or update a record.                                                                                                                               | Optional             | 55.0              |
| `overrideConfidence​ScoreThreshold` | Integer                                                                                       | Conflict confidence score threshold value for the extracted value.<br>Note: The value of this field overrides the confidence score threshold value set on the user interface.                               | Optional             | 55.0              |
| `recordTypeId`                      | String                                                                                        | ID of the record type of the target object.                                                                                                                                                                 | Optional             | 55.0              |
| `templateApiName`                   | String                                                                                        | API name of the document template to retrieve.                                                                                                                                                              | Optional             | 59.0              |

## Response Body for POST

[Document Process Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-document-process-output.md)
