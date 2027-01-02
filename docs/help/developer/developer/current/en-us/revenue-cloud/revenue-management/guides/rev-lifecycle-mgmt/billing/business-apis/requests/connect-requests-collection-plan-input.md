---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6390c0a29b875e2743e109dd2d571f31abd12edbc9f24d4c72b243f63eb7f83a
title: Collection Plan Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-collection-plan-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-collection-plan-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cf0e140785d2991de9b773a885520c7984672525048cf5d9bcbffa19ff2caff
products:
  - Revenue Cloud
---

# Collection Plan Input

Input representation of a single collection plan, including its optional nested collection plan items.

## JSON Example


```nolang
{
  "accountId": "001xx000003DGXYA2",
  "contactId": "003xx000004TXYZA1",
  "initialDueAmount": 7500,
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account associated with the collection plan.|Required|68.0|
|`collection​PlanItems`|[Collection Plan Item Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-collection-plan-item-input.md)[]|List of collection plan items to create under this collection plan. You can specify up to 200 collection plan items. If an item fails to create, the parent collection plan is rolled back.|Optional|68.0|
|`collection​Plan​ReasonId`|String|ID of the collection plan reason associated with the collection plan.|Optional|68.0|
|`collection​Plan​Segment`|String|Predefined segment associated with the collection plan. The segment is derived from criteria such as the collection amount and the number of days past due. Because this segment is a dynamic value that you define, the valid values vary by org.|Optional|68.0|
|`contactId`|String|ID of the contact associated with the collection plan.|Optional|68.0|
|`dueDate`|String|Date by which the payment toward the outstanding amount is expected, in `YYYY-MM-DD` format.|Optional|68.0|
|`initialDue​Amount`|Double|Initial due amount of the collection.|Optional|68.0|
|`overdue​Risk​Indicator`|String|Overdue risk level for the collection plan. Valid values are:<ul><li>`High`</li><li>`Low`</li><li>`Medium`</li></ul>|Optional|68.0|
|`usage​Type`|String|Usage type of the collection plan. Valid value is `Billing`.|Required|68.0|

