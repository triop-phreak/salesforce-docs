---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cf2067a2689b5f147779db90ca2e5e63d64968c94764cc82ae3f898f0b8ff10
title: Data Sync (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-contentlink-data-sync.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contentlink-data-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95a5d57401abe0905f7d288e7d3c02ef1d3bbee021608d5d71edce13aa288d77
products:
  - Salesforce Contracts
---

# Data Sync (POST)

Synchronize and save the updated values for a specified reference ID and a set of content link IDs.

## Resource


```nolang
/connect/content-link/data-sync
```

## Resource Example


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/content-link/data-sync
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentLink​DetailsList`|[Content Link Details Input](https://developer.salesforce.com/docs/revenue/clm-developer/requests/connect-requests-content-link-details-input.md)[]|List of content link records with their IDs and updated values. Each object includes a `contentLinkId` and a `contentValue` property value.|Required|65.0|
|`isBulk​Request`|Boolean|Indicates whether fields associated with the same object ID are grouped and fetched together in a single bulk request (`true`) or not (`false`).|Optional|66.0|
|`partialCommit`|Boolean|Indicates whether successful records should be committed in case of partial errors (`true`) or not (`false`). The default value is `false`.|Optional|65.0|
|`reference​ObjectId`|String|ID of the target Salesforce object that must be updated, such as a Contract record.|Optional|65.0|

## Response Body for POST

[Content Link Data Sync](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-content-link-data-sync-output.md)

