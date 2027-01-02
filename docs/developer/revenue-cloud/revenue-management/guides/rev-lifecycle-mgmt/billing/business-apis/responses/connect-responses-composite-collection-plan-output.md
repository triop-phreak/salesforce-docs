---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc07fc065b125a358f606a23def46bb34ea4fad6dbb4c2d407a006a77a404964
title: Composite Collection Plan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-composite-collection-plan-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-composite-collection-plan-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5f8569e2ff5a7c5cdfec7462c965da9fbab7fd4316868e3aa9005336f232c4d
products:
  - Revenue Cloud
---

# Composite Collection Plan

Output representation of the results for each collection plan.

## JSON Example


```nolang
{
  "results": [
    {
      "collectionPlanId": "1Eu000000000001AAA",
      "collectionPlanItemIds": [
        "1Ev000000000001AAA",
        "1Ev000000000002AAA"
      ],
      "isSuccess": true,
      "errors": null
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`results`|[Collection Plan](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-collection-plan-output.md)[]|List of results, with one result for each collection plan in the request.|Big, 68.0|68.0|

