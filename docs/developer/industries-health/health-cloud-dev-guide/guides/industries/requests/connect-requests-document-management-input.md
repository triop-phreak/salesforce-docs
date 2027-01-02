---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84b4a46f0626bf5e399d653559ade92ffe91fe10c2f81f018787fbc1e6a2e1f2
title: Document Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries/requests/connect-requests-document-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-document-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f84f0dc134cf13cb06891b1afccca4b7ba98be67715596ae821e6200d140fc78
products:
  - Life Sciences
---

# Document Management Input

Input representation for the document split request.

## Root XML tag

`<DocumentManagementInput>`

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isOcrRequested`|Boolean|Indicates whether OCR is required to process the content document (`true`) or not (`false`).<br/>By default, OCR is performed on the first five pages of the content document.<br/> Note: Set this field value to true to perform OCR on all the pages of a content document that contains more than five pages.|Optional|55.0|
|`linkedObjectFieldsMap`|Map\<String, String>|Represents the map that contains the linked object fields. For example, the linked object is the Document Checklist Item for Salesforce.|Optional|55.0|
|`pageSpecificationList`|[Page Specification List Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-page-specification-input.md)[]|The page specifications list representation.|Required|55.0|
|`targetFileName`|String|The name of the target file that is created from the split document.|Optional|55.0|

