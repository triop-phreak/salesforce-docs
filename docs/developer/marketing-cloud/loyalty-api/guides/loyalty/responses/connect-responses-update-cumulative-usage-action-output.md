---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4989f859fa720829c34d8023f8cd4398ac1240dd4fa641eeb233e7130f86a27
title: Update Cumulative Usage Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-update-cumulative-usage-action-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-update-cumulative-usage-action-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01ed7edecf52eb946539c4b173a06ba2358ab22ef35a7ba5dac02a8b2e5dd8e7
products:
  - Loyalty Management
---

# Update Cumulative Usage Action

Output representation of the update cumulative usage action type.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionType`|String|The type of action in the loyalty program process rule.|Small, 55.0|55.0|
|`promotion`|String|The name of promotion for which the member's cumulative usage is updated or reset.|Small, 55.0|55.0|
|`promotionId`|String|The ID of the promotion for which the member's cumulative usage is updated or reset.|Small, 55.0|55.0|
|`stepName`|String|The name of the step in the loyalty program process rule.|Small, 55.0|55.0|
|`updatedCumulative​PromotionUsage`|Integer|The updated value of the loyalty program member's usage towards the cumulative promotion.|Small, 55.0|55.0|

