---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7db11f8f92e081ef7bfbea34a8310f4501c9d517b4c514d41666c2c22c0ae32d
title: Composite Collection Plan Creation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-collections-composite-collection-plan.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-collections-composite-collection-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08d73c8cb4a162f681982c791d673ecbf267bdb5613f305c2b36ad93afecedcf
products:
  - Revenue Cloud
---

# Composite Collection Plan Creation (POST)

Create one or more collection plans, each with its collection plan items, in a single request.

This API creates each collection plan in the request together with its nested collection plan items. Each collection plan runs independently, so the request can partially succeed across plans. Within a single collection plan, if any of its collection plan items fail to create, the parent collection plan is rolled back. The response returns a result for each collection plan in the request that indicates whether the collection plan was created successfully and includes any errors.

A request can include up to 200 collection plans, and each collection plan can include up to 200 collection plan items.

## Special Access Rules

Set up collections and enable invoicing in your org.

## Resource


```nolang
/connect/collections/composite-collection-plan
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/collections/composite-collection-plan
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`collection​Plans`|[Collection Plan Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-collection-plan-input.md)[]|List of collection plans to create. Each plan can include a nested list of collection plan items to create with it. Specify at least 1 collection plan and up to 200 collection plans. Each collection plan can include up to 200 collection plan items.|Required|68.0|

## Response Body for POST

[Composite Collection Plan](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-composite-collection-plan-output.md)

