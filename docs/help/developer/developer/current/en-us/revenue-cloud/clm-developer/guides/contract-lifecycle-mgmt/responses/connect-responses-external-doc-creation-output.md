---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9122a2c92a7a1938669b61e451c624b756fae6b1d4dbf0038db47e374f4b938e
title: External Document Creation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-external-doc-creation-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-external-doc-creation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c135ef975043a6983a17d6c83903318f97ba3c9462af9af7dbe8f2ae69eca5d6
products:
  - Salesforce Contracts
---

# External Document Creation Output

Output representation for the create external document request.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`externalDocumentDetails`|Object|Details of the external document record that is created.|Small, 58.0|58.0|
|`isSuccess`|Boolean|Indicates whether the external document is created successful (`true`) or not (`false`).|Small, 58.0|58.0|
|`message`|String|Provides a description of the error message in case of failure|Small, 58.0|58.0|
|`ssoLinkUrl`|String|*\<Need description>.*|Small, 58.0|58.0|

## JSON Example


```nolang
{
  "isSuccess": true,
  "message": "",
  "ssoLinkUrl": "",
  "ExternalDocumentDTO": {
    "contentVersionId": "",
    "ExternalDocumentId": "",
    "ExternalUserId": "",
    "referenceObjectId": "",
    "referenceObjectType": "",
    "url": "",
    "eTag": ""
  }
}
```

