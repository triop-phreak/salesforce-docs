---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4bab33fa3ab453fa2ce1952a2404f282ed65b86e4759ee65be830991a36d253
title: Snapshot Index Log
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-snapshot-index-log-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-index-log-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8903c3d3619aaf522682f215fc62e87edc0d85604d3c2061b56217a9159bd8b
products:
  - Revenue Cloud
---

# Snapshot Index Log

Output representation of a snapshot index log.

## JSON Example


```nolang
          "indexLogs": [
            {
              "catalogSnapshotTime": "2024-11-06T16:14:30.000Z",
              "completionTime": "2024-11-06T16:16:02.000Z",
              "createdById": "005xx000001X7x7AAC",
              "indexBuildStatus": "COMPLETED",
              "indexBuildType": "FULL",
              "indexId": "0axxx00000000T3AAI",
              "numberOfChanges": 7
            },
            {
              "catalogSnapshotTime": "2024-11-06T15:03:32.000Z",
              "completionTime": "2024-11-06T15:05:02.000Z",
              "createdById": "005xx000001X7x7AAC",
              "indexBuildStatus": "COMPLETED_WITH_ERRORS",
              "indexBuildType": "INCREMENTAL",
              "indexId": "0axxx00000000RRAAY",
              "message": "Warning: Product errors found.",
              "numberOfChanges": 3
            },
            {
              "catalogSnapshotTime": "2024-11-06T12:35:34.000Z",
              "completionTime": "2024-11-06T12:35:34.000Z",
              "createdById": "005xx000001X7x7AAC",
              "indexBuildStatus": "COMPLETED",
              "indexBuildType": "INCREMENTAL",
              "indexId": "0axxx00000000RRAAY",
              "message": "There are no changes for the partial update.",
              "numberOfChanges": 0
            },
            {
              "catalogSnapshotTime": "2024-11-06T12:07:32.000Z",
              "completionTime": "2024-11-06T12:09:02.000Z",
              "createdById": "005xx000001X7x7AAC",
              "indexBuildStatus": "COMPLETED_WITH_ERRORS",
              "indexBuildType": "FULL",
              "message": "Warning: Product errors found.",
              "numberOfChanges": 1
            }
          ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`catalog​SnapshotTime`|String|Catalog snapshot time of the index.|Small, 63.0|63.0|
|`completion​Time`|String|Completion time of the index.|Small, 63.0|63.0|
|`createdBy​Id`|String|ID of the user that initiated the index build.|Small, 63.0|63.0|
|`indexBuild​Status`|String|Status of the index build.|Small, 63.0|63.0|
|`indexBuild​Type`|String|Type of the index build. Valid values are `FULL`—Specifies a full index build or `INCREMENTAL`—Specifies an incremental index build. Available in API version 63.0 and later.|Small, 63.0|63.0|
|`index​Id`|String|ID of the index.|Small, 63.0|63.0|
|`message`|String|Message for the index status.|Small, 63.0|63.0|
|`numberOf​Changes`|Integer|Number of new or changed products included in the index.|Small, 63.0|63.0|

