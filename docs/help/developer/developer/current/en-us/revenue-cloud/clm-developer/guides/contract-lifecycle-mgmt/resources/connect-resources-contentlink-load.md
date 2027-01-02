---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8182855c23cae7df79e8afc9bdbabaefc9b702fd93a6fa663ca42250581b248
title: Content Link Load (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-contentlink-load.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contentlink-load.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feb4d8def8d797cbaa8266e697143af8b91ff3f112d86781f38470c14caa8145
products:
  - Salesforce Contracts
---

# Content Link Load (POST)

Fetches the content data for a specified reference ID or set of content link IDs.

## Resource


```nolang
/connect/content-link/load
```

## Example POST


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/content-link/load
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "referenceObjectId": "a0X4W00000X8jklUAB",
  "isBulkRequest": "false",
  "contentLinkIds": [
    "0D56A000008yhfSAAQ",
    "0D56A000008yhgTABQ"
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`content​LinkIds`|String[]|List of the content link IDs to fetch the data.|Optional|62.0|
|`isBulk​Request`|Boolean|Indicates whether fields associated with the same object ID are grouped and fetched together in a single bulk request (`true`) or not (`false`).|Optional|66.0|
|`reference​ObjectId`|String|ID of the reference object to retrieve the content data.|Optional|62.0|

## Response Body for POST

[Content Link List](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-content-link-list.md)

