---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60516b0ee0dc77f5d3ee4db422a8c4de02a98a32744bd21a5ab5e38e68a1e896
title: Snapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-snapshot-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11cb8ce2b5d4e97eeec8f44e92718f384ec630d6728902acd53056c7d0644546
products:
  - Revenue Cloud
---

# Snapshot

Output representation of the list of active snapshots.

## JSON Example


```nolang
  "snapshots": [
    {
      "activationDate": "2024-11-06T06:58:02.000Z",
      "activationStatus": "ACTIVE",
      "activationType": "IMMEDIATE",
      "id": "1Avxx0000004C92CAE",
      "snapshotIndexes": [
        {
          "createdDate": "2024-11-06T06:56:49.000Z",
          "id": "1D6xx0000004C92CAE",
          "indexBuildType": "FULL",
          "indexInfos": [
            {
              "buildType": "FULL",
              "id": "0axxx00000000T3AAI",
              "isIncrementable": true,
              "usageType": "LIVE"
            }
          ],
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
          ],
          "indexType": "PRODUCT",
          "lastBuildStatus": "IN_PROGRESS",
          "venueId": "1D6xx0000004C92CAE"
        }
      ]
    }
  ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`activation​Date`|String|Activation date of the snapshot.|Small, 62.0|62.0|
|`activation​Status`|String|Activation status of the snapshot. Valid values are `NONE`, `ACTIVE`—Snapshot is in active status, or `EXPIRED`—Snapshot is in expired status.|Small, 62.0|62.0|
|`activation​Type`|String|Activation type of the snapshot. Valid values are `IMMEDIATE`—Snapshot is activated immediately after a successful build.|Small, 62.0|62.0|
|`id`|String|ID of the snapshot.|Small, 61.0|61.0|
|`snapshot​Indexes`|[Snapshot Index](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-index-output.md)[]|List of indexes created in the snapshot.|Small, 62.0|62.0|

