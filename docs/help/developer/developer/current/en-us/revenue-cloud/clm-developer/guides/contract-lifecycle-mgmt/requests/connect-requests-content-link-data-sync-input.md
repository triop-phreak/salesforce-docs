---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db5e91b6f5c7fff04462c0c58e66ebb3a85a700202f62ab2fed93d0695a918e3
title: Content Link Data Sync Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-content-link-data-sync-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-content-link-data-sync-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31d80619836ffcee39380d31b1617d743704439ce797ed33edaf66fffb64e755
products:
  - Salesforce Contracts
---

# Content Link Data Sync Input

Input representation of the entire request to synchronize token data from a document to sObjects.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentLink​DetailsList`|[Content Link Details Input](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-content-link-details-input.md)[]|List of content link records with their IDs and updated values. Each object includes a `contentLinkId` and a `contentValue` property value.|Required|65.0|
|`isBulk​Request`|Boolean|Indicates whether fields associated with the same object ID are grouped and fetched together in a single bulk request (`true`) or not (`false`).|Optional|66.0|
|`partialCommit`|Boolean|Indicates whether successful records should be committed in case of partial errors (`true`) or not (`false`). The default value is `false`.|Optional|65.0|
|`reference​ObjectId`|String|ID of the target Salesforce object that must be updated, such as a Contract record.|Optional|65.0|

## JSON Example


```nolang
{
  "referenceObjectId": "069xx0000004CsCAAU",
  "partialCommit": "false",
  "isBulkRequest": "false",
  "contentLinkDetailsList": [
    {
      "contentLinkId": "6UPVW00000003CQ4AY",
      "contentValue": "Contract Description for JSON"
    },
    {
      "contentLinkId": "6UPxx0000004CCGGA2",
      "contentValue": "3"
    }
  ]
}
```

