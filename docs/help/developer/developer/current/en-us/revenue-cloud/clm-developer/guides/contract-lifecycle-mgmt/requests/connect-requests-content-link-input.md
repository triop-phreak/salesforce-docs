---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0622057dd83928920efdf6f29dd5e5a3b7d13c7684a075e1737f16e666fb4003
title: Content Link Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-content-link-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-content-link-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e71353138f87120e9cc41beb858c4dafc254afce97b95f17c60ae79ef6da691f
products:
  - Salesforce Contracts
---

# Content Link Input

Input representation of the request to fetch the content token data from the ContentLink object.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`content​LinkIds`|String[]|List of the content link IDs to fetch the data.|Optional|62.0|
|`isBulk​Request`|Boolean|Indicates whether fields associated with the same object ID are grouped and fetched together in a single bulk request (`true`) or not (`false`).|Optional|66.0|
|`reference​ObjectId`|String|ID of the reference object to retrieve the content data.|Optional|62.0|

## JSON Example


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

