---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c1dc70fd192f603dee43c2ec2cc320de566c0de10f3c9172ea9127cd17c28c7
title: Credit Points Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-credit-points-action-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-credit-points-action-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aaa9761fa8bc1e186d5e9cd78f8c7d66008385dcf31627b949020a89eeb0833
products:
  - Loyalty Management
---

# Credit Points Action

Output representation of the credit points action type.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionType`|String|The type of action in the loyalty program process rule.|Small, 55.0|55.0|
|`changeInEscrow​PointsBalance`|Double|The change in the escrow points balance of the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`changeInPointsBalance`|Double|The change in the points balance of the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`escrowPointsCredit​Date`|String|The date on which points that are added to the escrow points balance of the loyalty program member associated with the transaction journal must be rolled over to the points balance of the member.|Small, 55.0|55.0|
|`loyaltyProgram​CurrencyName`|String|The name of the loyalty program currency for which points have been credited to the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`promotionId`|String|The ID of the promotion associated with the rule.|Small, 55.0|55.0|
|`stepName`|String|The name of the step in the loyalty program process rule.|Small, 55.0|55.0|

