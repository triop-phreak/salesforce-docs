---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38eb749133b1093c77d68af97a93ac43d76280e31bb9e6649fb6a7e0813dd030
title: Snapshot Index
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-snapshot-index-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-index-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d96bc0572c76a224a0042816def0f6fdc9a065e242d748881550e3dedd44113
products:
  - Revenue Cloud
---

# Snapshot Index

Output representation of the snapshot index of a run-time catalog.

## JSON Example


```nolang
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
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`completed​Date`|String|Completed date of the snapshot index.|Small, 62.0|62.0|
|`created​Date`|String|Created date of the snapshot index.|Small, 62.0|62.0|
|`id`|String|ID of the snapshot index.|Small, 62.0|62.0|
|`indexBuild​Type`|String|Build type of the snapshot index. Valid value is `FULL`—Specifies a full index build or `INCREMENTAL`—Specifies an incremental index build. Available in API version 63.0 and later.|Small, 62.0|62.0|
|`indexInfos`|[Index Info](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-index-info-output.md)|Index information records associated with the snapshot index.|Small, 63.0|63.0|
|`indexLogs`|[Index Logs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-index-log-output.md)[]|Index logs associated with the snapshot index.|Small, 63.0|63.0|
|`indexType`|String|Index type of the snapshot index. Valid value is `PRODUCT`—Snapshot index is of product type.|Small, 62.0|62.0|
|`lastBuild​Status`|String|Last build status of the snapshot index. Valid values are `IN_PROGRESS`—Snapshot index build is in progress, `FAILED`—Snapshot index build failed, or `COMPLETED`—Snapshot index build completed successfully.|Small, 62.0|62.0|
|`numberOf​Records`|Integer|Number of indexed records.|Small, 62.0|62.0|
|`venueId`|String|Venue ID of the snapshot index.|Small, 63.0|63.0|

