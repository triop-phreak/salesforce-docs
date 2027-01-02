---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a8cf448531fa86e59d1ebf8882eed1a323dd0d9001c6622c312a107b9b77452
title: Save External Document Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-save-external-document-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-save-external-document-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 474923ec75ff1cc34dff12d0ae0f42639865401b6d28afd6b068b7a0f1c457ef
products:
  - Salesforce Contracts
---

# Save External Document Input

Input representation to save external document to salesforce.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`externalDocumentId`|String|ID of an external document.|Required|58.0|
|`isAsync`|Boolean|Is Async|Required|58.0|
|`metadata`|[External Document Metadata](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-external-document-metadata.md)|Metadata|Optional|58.0|

## JSON Example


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

