---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55b378dc99f1a65e1864547e8861f9a70a2ab3913217d6fe059a304c2d05c35f
title: External Document Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-external-document-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-external-document-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5891b5adae0192011ef90e5aeb751c9531e7f156a162855d75b3ddfbee3278c5
products:
  - Salesforce Contracts
---

# External Document Output

Output representation of the details of an external document.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentVersionId`|String|ID of the salesforce content version.|Small, 58.0|58.0|
|`externalDocumentId`|String|ID of the external document record.|Small, 58.0|58.0|
|`externalUserId`|String|ID of an external user.|Small, 58.0|58.0|
|`referenceObject`|String|API name for salesforce reference object.|Small, 58.0|58.0|
|`referenceObjectId`|String|ID of the salesforce reference object.|Small, 58.0|58.0|
|`url`|String|URL for the external document.|Small, 58.0|58.0|

## JSON Example


```nolang

{
    "contentVersionId":"",
    "externalDocumentId":""
    "externalUserId":""
    "referenceObjectId":""
    "referenceObject":""//ContractDocumentVersion”, “DocumentTemplate"
    "url":""
}

```

