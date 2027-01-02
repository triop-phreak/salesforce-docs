---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 791e97e3aeba158491420c7699903c3c7d4f4fae6448cdf26ac7fa68679ffbe2
title: Snapshot Deployment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-snapshot-deployment-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-snapshot-deployment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b15bd04aef19390ee9f8c6264f41401c048407756625f38b4cdfdd84177e942
products:
  - Revenue Cloud
---

# Snapshot Deployment Input

Input representation of the request to deploy a run-time catalog snapshot.

**JSON Example**

This example shows a sample request to build a new snapshot with immediate activation.


```nolang
{
  "snapshot": {
    "activationType": "IMMEDIATE"
  },
  "buildType": "FULL"
}
```

This example shows a sample request to rebuild a snapshot in the `active` status.


```nolang
{
  "snapshot": {
    "activationType": "IMMEDIATE",
    "id": "1Avxx0000005DFe1AM"
  },
  "buildType": "FULL"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`buildType`|String|Build type of the snapshot index. Valid value is `FULL`—Specifies a full index build or `INCREMENTAL`—Specifies an incremental index build. Available from API version 63.0 and later.|Required|62.0|
|`snapshot`|[Run-time Catalog Snapshot Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-runtime-catalog-snapshot-input.md)[]|Snapshot to deploy.|Required|62.0|

