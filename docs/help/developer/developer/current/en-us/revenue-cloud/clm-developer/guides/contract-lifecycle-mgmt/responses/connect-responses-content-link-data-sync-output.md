---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a19e252522b5e93bc79c10e7844de19a82e86df0e2bf1892a98fe7fb2fccc3c
title: Content Link Data Sync
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-content-link-data-sync-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-link-data-sync-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 341fed7a153db790de11963007320e4a970b56988352bb0688efab83812f146f
products:
  - Salesforce Contracts
---

# Content Link Data Sync

Output representation that contains the details of data synchronization with success and failure information.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`failedContent​LinkDataList`|[Content Link Data Sync Detail](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-link-data-sync-detail.md)[]|List of content links that failed to update, including error details.|Small, 65.0|65.0|
|`reference​ObjectId`|String|ID of the sObjects that were updated.|Small, 65.0|65.0|
|`saveCommitted`|Boolean|Indicates whether successful transactions were committed to the database (`true`) or not (`false`).|Small, 65.0|65.0|
|`successContent​LinkDataList`|[Content Link Data Sync Detail](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-link-data-sync-detail.md)[]|List of content links that were successfully updated.|Small, 65.0|65.0|

## JSON Example


```nolang
{
  "failedContentLinkDataList": [
    {
      "contentLinkId": "6UPxx0000004CCGGA2",
      "failureReason": "Contract Term: value not of required type: 3",
      "isSuccess": false,
      "value": "3"
    }
  ],
  "referenceObjectId": "069xx0000004CsCAAU",
  "saveCommitted": false,
  "successContentLinkDataList": [
    {
      "contentLinkId": "6UPxx0000004C92GAE",
      "isSuccess": true,
      "value": "Contract Description for JSON"
    }
  ]
}
```

