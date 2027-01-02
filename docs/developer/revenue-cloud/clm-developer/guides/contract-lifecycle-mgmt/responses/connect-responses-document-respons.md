---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c448205d1a49fd8f5f15d90667205cc2ab7aff8f88ffe03d8445b4b486d4cf37
title: Document Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-document-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-document-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e1a0ae1c8309aeccd3d3c46cfda4e71fa222ffa7d1c1c86601d3cc934aeb5de
products:
  - Salesforce Contracts
---

# Document Record

Document record.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additionalFields`|Map\<String, String>|Additional fields related to document for custom implementation.|Big, 56.0|56.0|
|`fileExtension`|String|The file extension of document.|Small, 56.0|56.0|
|`name`|String|The name of document.|Small, 56.0|56.0|
|`sourceId`|String|The source ID of document.|Small, 56.0|56.0|
|`sourceType`|String|The source type of document.|Small, 56.0|56.0|

## Response Example


```nolang

{
    "documents": 
    [
       
        {
            "name":"docx-template",
            "sourceId": "800xx000000boTRAAY",
            "fileExtension":"docx",            
            "sourceType":"Content",
            "additionalFields":
                {
                    "key1": "value1"
                }
        },
        {
            "name":"annual-contract-doc",
            "sourceId": "800xx000000boQTFGS",
            "fileExtension":"pdf",            
            "sourceType":"Content",
            "additionalFields":
                {
                    "key1": "value1",
                    "key2": "value2"
                }
        }
    ]
}
```

