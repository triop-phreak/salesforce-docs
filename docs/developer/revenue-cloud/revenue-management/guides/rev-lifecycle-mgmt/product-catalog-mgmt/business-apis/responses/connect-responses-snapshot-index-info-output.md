---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb6a0034812413f67c4ca34c135d4c34735189a80366b4b2b14dc35f8cb90d50
title: Snapshot Index Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-snapshot-index-info-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-index-info-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e97f7c352298983354f015bc553695dcb2ed43024a08f3665b6620c474506cc9
products:
  - Revenue Cloud
---

# Snapshot Index Info

Output representation of the details of a snapshot index.

## JSON Example


```nolang
 "indexInfos": [
            {
              "buildType": "FULL",
              "id": "0axxx00000000T3AAI",
              "isIncrementable": true,
              "usageType": "LIVE"
            }
          ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`buildType`|String|Build type of the index. Valid values are `FULL`—Specifies a full index build or `INCREMENTAL`—Specifies an incremental index build. Available in API version 63.0 and later.|Small, 63.0|63.0|
|`id`|String|ID of the index information record.|Small, 63.0|63.0|
|`isIncrementable`|Boolean|Indicates whether a partial build is enabled (`true`) or disabled (`false`).|Small, 63.0|63.0|
|`usageType`|String|Usage type of the index. Valid values are `LIVE`—Index usage type is live or `OUT_OF_USE`—Index usage type is out of use.|Small, 63.0|63.0|

