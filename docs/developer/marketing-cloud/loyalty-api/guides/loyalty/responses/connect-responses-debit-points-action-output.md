---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfc7f38db506ee106f247bce13e183d3fe46751ce13c59b38352aef43780d29e
title: Debit Points Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-debit-points-action-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-debit-points-action-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 684841be353ee8f86dd35bf431c7c152ca7c2dfd53c1d6ba1d613cfde4e10430
products:
  - Loyalty Management
---

# Debit Points Action

Output representation of the debit points action type.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionType`|String|The type of action in the loyalty program process rule.|Small, 55.0|55.0|
|`changeInPoints​Balance`|Double|The change in the points balance of the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`loyaltyProgram​CurrencyName`|String|The name of the loyalty program currency for which points have been debited from the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`promotionId`|String|The ID of the promotion associated with the rule.|Small, 55.0|55.0|
|`stepName`|String|The name of the step in the loyalty program process rule.|Small, 55.0|55.0|

