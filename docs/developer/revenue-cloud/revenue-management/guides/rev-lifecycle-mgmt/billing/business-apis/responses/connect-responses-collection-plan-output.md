---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 319178e36f716112da4651df9fbfd363027af441eefa583c8d102182b023fa62
title: Collection Plan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-collection-plan-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-collection-plan-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b8a43a023fd01104f437c4fb852c7f896c1f9cc4b876701e204b8c9116d72ec
products:
  - Revenue Cloud
---

# Collection Plan

Output representation of the result of a single collection plan creation request.

## JSON Example


```nolang
{
  "collectionPlanId": "1Eu000000000001AAA",
  "collectionPlanItemIds": [
    "1Ev000000000001AAA",
    "1Ev000000000002AAA"
  ],
  "isSuccess": true,
  "errors": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`collection​PlanId`|String|ID of the created collection plan. This value is null if the creation failed.|Big, 68.0|68.0|
|`collection​Plan​ItemIds`|String[]|IDs of the created collection plan items. This value is null if the creation failed.|Big, 68.0|68.0|
|`errors`|[Collection Plan Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-collection-plan-error.md)[]|List of errors that occurred while creating the collection plan. This value is null if the creation succeeded.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether collection plan creation was successful (`true`) or not (`false`).|Big, 68.0|68.0|

