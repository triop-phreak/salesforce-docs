---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0d84af1bad1ef6eee06b40a783c21a9027f1f52d5ebebec933fb27b3ae7a74f
title: Composite Collection Plan Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-composite-collection-plan-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-composite-collection-plan-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9261943ddae6e5da9fcdb230cbaeac09d85ccccd4fc3330754e35609f3836ebb
products:
  - Revenue Cloud
---

# Composite Collection Plan Input

Input representation of one or more collection plans, each with its optional nested collection plan items.

## JSON Example


```nolang
{
  "collectionPlans": [
    {
      "accountId": "001xx000003DGXYA2",
      "contactId": "003xx000004TXYZA1",
      "initialDueAmount": 7500.00,
      "collectionPlanSegment": "High Risk",
      "dueDate": "2026-06-15",
      "collectionPlanReasonId": "0cR000000000001",
      "usageType": "Billing",
      "overdueRiskIndicator": "High",
      "collectionPlanItems": [
        {
          "invoiceId": "inv000000000001"
        },
        {
          "invoiceId": "inv000000000002"
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`collection​Plans`|[Collection Plan Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-collection-plan-input.md)[]|List of collection plans to create. Each plan can include a nested list of collection plan items to create with it. Specify at least 1 collection plan and up to 200 collection plans. Each collection plan can include up to 200 collection plan items.|Required|68.0|

