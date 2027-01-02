---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12ff7333277010dcf75b91c32d273982006df4598090e09b84b7c7c6e50381da
title: Document Process Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-requests-document-process-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-requests-document-process-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 377a7cb34b4f5431b6a8b15e6729efe8dcbbb1e0139924f85aea29daac99ef10
products:
  - Industry Solutions
---

# Document Process Input

Input representation of the content document or received document record to create or update a Salesforce object record.

## Properties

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
