---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b98822d1875fb01dcb9ab2bcfd0d896a77b8b59eae5d51656bd0a1d5d4933d9b
title: Split Documents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries/resources/intelligent-doc-management/connect-resources-split-documents.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-split-documents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79d9661826febd0afd0a0c3d1daa6247e66e5d9facae19a712bec82efbd12d37
products:
  - Life Sciences
---

# Split Documents

Split a document and attach one or more pages from the transformed document to Salesforce records.

For example, suppose you receive a fax containing multiple patients' documents in a single scanned copy. As needed, separate the document pages and attach the split documents to the patient's record.

## Resource


```nolang
/connect/document-automation/contentDocuments/${contentDocumentId}/linkedObjects/${linkedObjectId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org, and replace `{XX.X}` with the API version.


```nolang
https://{yourInstance}.salesforce.com/services/data/v{XX.X}/connect​/document-automation/contentDocuments/0ioRM0000004CqTYAU/linkedObjects/0OxRM0000004CqTYAU
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contentDocumentID`|String|The ID of the content document to be split.|Required|55.0|
|`linkedObjectID`|String|The ID of the linked object with which the split document must be associated. This is the ID of the DocumentChecklistItem object for Salesforce.|Required|55.0|

## Request Body for POST

### JSON Example


```nolang
{
    "pageSpecificationList": { 
        "pageSpecifications": [
            {
                "page":1,
                "rotation":0,
                "addToTargetFile":"true"
            },
            {
                "page":2,
                "rotation":0,
                "addToTargetFile":"true"
            }
        ]
    },
    "linkedObjectFieldsMap" : {
        "linkedObjectFields" : {"ReceivedDocumentId" : "0ioxx00000000ODAAY"}
    },
    "isOcrRequested" : true
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isOcrRequested`|Boolean|Indicates whether OCR is required to process the content document (`true`) or not (`false`).<br/>By default, OCR is performed on the first five pages of the content document.<br/> Note: Set this field value to true to perform OCR on all the pages of a content document that contains more than five pages.|Optional|55.0|
|`linkedObjectFieldsMap`|Map\<String, String>|Represents the map that contains the linked object fields. For example, the linked object is the Document Checklist Item for Salesforce.|Optional|55.0|
|`pageSpecificationList`|[Page Specification List Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-page-specification-input.md)[]|The page specifications list representation.|Required|55.0|
|`targetFileName`|String|The name of the target file that is created from the split document.|Optional|55.0|

## Response Body for POST

[Document Management Result](https://developer.salesforce.com/docs/industries/responses/connect-responses-document-management-result.md)

