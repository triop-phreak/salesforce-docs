---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 179d09154c2e19f7c2fd1ad2a43b462334b086f4a6d1c85c3c3ea9fda4f26b38
title: Billing Arrangement Line
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-billing-arrangement-line.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-arrangement-line.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f597fa10bc07a45527a2e3136e3df2815495456a39b5933652743f3c1a289fd0
products:
  - Revenue Cloud
---

# Billing Arrangement Line

Output representation that contains the details of a specific line item within a billing arrangement, defining how charges are split for an account.

## JSON Example


```nolang
{
  "billingArrangementLineId": "1blxx000000006TAAQ",
  "accountId": "accId1",
  "billingAccountId": "bAccId1",
  "isRemainderAdjustmentAccount": false,
  "percentage": 60.00
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|ID of the account associated with the billing line.|Big, 66.0|66.0|
|`billing​AccountId`|String|ID of the billing account responsible for this portion of the bill.|Big, 66.0|66.0|
|`billingArrangement​LineId`|String|Unique ID of the billing arrangement line.|Big, 66.0|66.0|
|`isRemainder​AdjustmentAccount`|Boolean|Indicates whether the specific line is designated as the adjustment account for any remainder (`true`) or not (`false`).|Big, 66.0|66.0|
|`percentage`|Double|Percentage of the charge allocated to this line.|Big, 66.0|66.0|

