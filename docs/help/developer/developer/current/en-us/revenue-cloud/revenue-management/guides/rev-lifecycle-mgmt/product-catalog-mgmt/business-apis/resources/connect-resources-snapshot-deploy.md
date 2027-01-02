---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35a936fef695f8830bbc99557f9497288124817238ea32971b38da201685194a
title: Snapshot Deployment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-snapshot-deploy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-snapshot-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8754929b7da730399a554638346a27898f668669a0caacf4eb55f3913637f236
products:
  - Revenue Cloud
---

# Snapshot Deployment (POST)

Create indexes for a snapshot. Indexes improve search results and make it easier to find products at run time through search terms.

**Resource**


```nolang
/connect/pcm/index/deploy
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/index/deploy
```

**Available Version:** 62.0

**HTTP Methods:** POST

**Request Body for POST**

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
|`snapshot`|[Run-time Catalog Snapshot Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-runtime-catalog-snapshot-input.md)[]|Snapshot to deploy.|Required|62.0|

**Response Body for POST:** [Snapshot Deployment](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-snapshot-deployment-output.md)

