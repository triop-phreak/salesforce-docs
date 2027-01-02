---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b36b369679b0eda5961649d753d88bfd6dbfe537a3f03089b285a0dbe6acd088
title: Collection Plan Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-collection-plan-item-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-collection-plan-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a6a1731a633a81a59d83913dc7819223ce91821e320c1bb44b4c4186baafa65
products:
  - Revenue Cloud
---

# Collection Plan Item Input

Input representation of a single collection plan item to create under a collection plan.

## JSON Example


```nolang
{
  "collectionPlanId": "1Eu000000000001AAA",
  "invoiceId": "inv000000000001"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`collection​PlanId`|String|ID of the collection plan that the item belongs to. When the item is nested within a collection plan in the same request, this property defaults to the parent collection plan.|Optional|68.0|
|`invoiceId`|String|ID of the invoice associated with the collection plan item. The invoice must have a status of `Posted` and a settlement status other than `Settled`. All invoices associated with a collection plan must use the same currency.|Required only if `collectionPlanItems` is present|68.0|

