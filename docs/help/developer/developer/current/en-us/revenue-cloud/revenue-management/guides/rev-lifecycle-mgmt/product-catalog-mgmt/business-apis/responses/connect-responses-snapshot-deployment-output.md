---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4dfc5068066a6b12c350503e31e35a872fa4be48693338fc11ba05e5b63e206
title: Snapshot Deployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-snapshot-deployment-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-deployment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23317e8722fb6cf4712dc1f4d6797eadb7ea537d8c97d79ca85f41d34fe7d382
products:
  - Revenue Cloud
---

# Snapshot Deployment

Output representation of the snapshot deployment.

## JSON Example

This example shows a sample response to the request to build a new snapshot with immediate activation.


```nolang
{
  "errors": [],
  "snapshot": {
    "activationStatus": "NONE",
    "activationType": "IMMEDIATE",
    "id": "1Avxx0000004CFU",
    "snapshotIndexes": [
      {
        "createdDate": "2024-07-24T21:10:48.000Z",
        "id": "1D6xx0000004CFU",
        "indexBuildType": "FULL",
        "indexType": "PRODUCT",
        "lastBuildStatus": "IN_PROGRESS"
      }
    ]
  },
  "statusCode": "200"
}
```

This example shows a sample response of the request to rebuild a snapshot in the `active` status.


```nolang
{
  "errors": [],
  "snapshot": {
    "activationStatus": "NONE",
    "activationType": "IMMEDIATE",
    "id": "1Avxx0000004CH6",
    "snapshotIndexes": [
      {
        "createdDate": "2024-07-24T21:13:05.000Z",
        "id": "1D6xx0000004CH6",
        "indexBuildType": "FULL",
        "indexType": "PRODUCT",
        "lastBuildStatus": "IN_PROGRESS"
      }
    ]
  },
  "statusCode": "200"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|List of errors, if any.|Small, 62.0|62.0|
|`snapshot`|[Snapshot](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-snapshot-output.md)[]|Run-time catalog snapshot associated with the created index.|Small, 62.0|62.0|
|`statusCode`|String|Code indicating the status of the request.|Small, 62.0|62.0|

