---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 682e67f2b77d4f256e064fb2e3c7964c2983567be934e99743fc1ce660d856a0
title: Content Link Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-content-link-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-content-link-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f680b5604edcfc845ac8fbe968e63980f848eb3bbf86d08b94651c03dd9f4104
products:
  - Salesforce Contracts
---

# Content Link Details Input

Input representation of the request to synchronize content token data from a document to sObjects. It specifies the ID of an individual content link and its corresponding new value to be updated.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentLinkId`|String|ID of the content link object.|Required|65.0|
|`contentValue`|String|Updated token value data from the document.|Required|65.0|

## JSON Example


```nolang
{
  "contentLinkId": "6UPxx0000004C92GAE",
  "contentValue": "Contract Description for JSON"
}
```

