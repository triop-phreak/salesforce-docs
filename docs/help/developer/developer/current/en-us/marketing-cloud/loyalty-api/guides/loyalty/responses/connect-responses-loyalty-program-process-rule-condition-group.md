---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2971cec2adf835a8ea147f3b0fb96a64859ab2e24288552c2b91977b874b0f12
title: Loyalty Program Process Rule Condition Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-program-process-rule-condition-group.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-condition-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5adfd3d08f420bb7e313103255a0c5e0de995402a744198b7038627e591dc8bf
products:
  - Loyalty Management
---

# Loyalty Program Process Rule Condition Group

Output representation of the loyalty program process rule condition group.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childSteps`|[Loyalty Program Process Rule Step](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-step.md)[]|The child steps of the condition group.|Small, 55.0|55.0|
|`errorMessage`|String|The message stating the reason for error, if any.|Small, 55.0|55.0|
|`sequenceNumber`|Integer|The sequence number of a rule step in a rule.|Small, 55.0|55.0|
|`status`|String|The status of the loyalty program process rule step execution. Possible values are `CriteriaNotMet`, `Failed`, or `Success`.|Small, 55.0|55.0|
|`stepName`|String|The name of the step in the loyalty program process rule.|Small, 55.0|55.0|
|`stepType`|String|Specifies the type of step in the loyalty program process rule. Possible values are `Action`, `Condition`, `ConditionGroup`, or `DefaultPath`.|Small, 55.0|55.0|

