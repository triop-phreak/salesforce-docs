---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c750c8bae825890ce11b31f5f3656f00087416200898ea069eb8bbcd83156d8a
title: Loyalty Program Process Rule Condition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-program-process-rule-condition.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-condition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51912409d3d3866f16257dd9b2ce9637bd912d80bbf3c05181544fd771993b94
products:
  - Loyalty Management
---

# Loyalty Program Process Rule Condition

Output representation of the loyalty program process rule condition.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childSteps`|[Loyalty Program Process Rule Step](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-step.md)[]|The child steps of the condition.|Small, 55.0|55.0|
|`errorMessage`|String|The message stating the reason for error, if any.|Small, 55.0|55.0|
|`filterCondition`|String|The logic that is specified to apply the filter conditions.|Small, 55.0|55.0|
|`filterCriteria`|[Loyalty Program Process Rule Condition Filter Criteria](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-condition-filter-criteria.md)[]|The filter criteria of a condition.|Small, 55.0|55.0|
|`isConditionMet`|Boolean|Indicates whether the transaction journal meets this condition (`true`) or not (`false`).|Small, 55.0|55.0|
|`sequenceNumber`|Integer|Sequence number of a rule step in a rule.|Small, 55.0|55.0|
|`status`|String|The status of the loyalty program process rule step execution. Possible values are `CriteriaNotMet`, `Failed`, or `Success`.|Small, 55.0|55.0|
|`stepName`|String|The name of the step in the loyalty program process rule.|Small, 55.0|55.0|
|`stepType`|String|Specifies the type of step in the loyalty program process rule. Possible values are `Action`, `Condition`, `ConditionGroup`, or `DefaultPath`.|Small, 55.0|55.0|

