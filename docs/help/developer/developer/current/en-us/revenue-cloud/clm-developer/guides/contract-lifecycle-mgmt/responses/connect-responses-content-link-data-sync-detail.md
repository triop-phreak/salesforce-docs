---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b18c33ea32b38697ce9f31d4deee42e56e92d3741e7519d4033a9fd8a7ea6753
title: Content Link Data Sync Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-content-link-data-sync-detail.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-link-data-sync-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a3d591dd3a2ab070a9387b67b1a85f141acf4ec36d4b4c0d4fe362ad05517a1
products:
  - Salesforce Contracts
---

# Content Link Data Sync Detail

Output representation that contains content link details for the requested IDs.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentLinkId`|String|Record ID of the content link.|Small, 65.0|65.0|
|`failureReason`|String|Reason for the failure, if the `isSuccess` property value is `false`.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the data sync validation was successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`value`|String|Represents the data for the content.|Small, 65.0|65.0|

## JSON Example


```nolang
{
  "contentLinkId": "6UPxx0000004CCGGA2",
  "value": "3",
  "isSuccess": false,
  "failureReason": "Contract Term: value not of required type: 3"
}
```

