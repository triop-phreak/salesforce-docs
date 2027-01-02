---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34c2e5e80ff8149fcdfb0d584de1fbf07514fbf01cd9536760cb53c057317fd0
title: Snapshot Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-snapshot-collection-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-collection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69832f47f1588d381ea12288b289ba0be394e1430b394a1d9f247873a0937c89
products:
  - Revenue Cloud
---

# Snapshot Collection

Output representation of the retrieved snapshot collection.

## JSON Example


```nolang
{
  "errors": [],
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
  ],
  "statusCode": "200"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|List of errors, if any.|Small, 62.0|62.0|
|`snapshots`|[Snapshot](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-output.md)[]|List of active snapshots.|Small, 62.0|62.0|
|`statusCode`|String|Code indicating the status of the request.|Small, 62.0|62.0|

