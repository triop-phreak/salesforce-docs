---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08438dfbcd08420f14de3c161966a405ed262f10d5f5209b1185f1b472c9a00a
title: External Documents Save
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/external-document/connect-resources-external-document-save.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-external-document-save.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63ec7b7b81effbc2c0c8e869d929fb2070d316d84999fc0dcd82205cd34f96f8
products:
  - Salesforce Contracts
---

# External Documents Save

Save external documents.

## Resource


```nolang
/connect/external-document/save
```

## Available Version

58.0

## Example for PUT


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0/connect/external-document?externalDocumentId=${externalDocumentId}&isAsync=false
```

## HTTP Methods

PUT

## Request Body for PUT

**JSON Example**


```nolang

{
    "externalDocumentId" : "id",
    "isAsync" : "false", 
    "metadata": {
        "sections" : [
            {
                "guid": "guid1",
                "name": "test1",
                "isReadonly": false
            },
            {
                "guid": "guid2",
                "name": "test2",
                "isReadonly": false
            }
        ],
        "objectReferences" :[
            {
                "objectType": "clause",
                "objectId": "clauseid1",
                "usages": {
                    "sectionIds": [
                        "guid1",
                        "guid2"
                    ],
                    "usedInDocument": true
                }
            },
            {
                "objectType": "clause",
                "objectId": "clauseid2",
                "usages": {
                    "sectionIds": [
                        "guid1",
                        "guid2"
                    ],
                    "usedInDocument": false // points to if this object is used in document as well without sections
                }
            }
        ]
    }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`externalDocumentId`|String|ID of an external document.|Required|58.0|
|`isAsync`|Boolean|Is Async|Required|58.0|
|`metadata`|[External Document Metadata](https://developer.salesforce.com/docs/revenue/requests/connect-requests-external-document-metadata.md)|Metadata|Optional|58.0|

## Response Body for PUT

[Save External Document Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-save-external-document.md)

