---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acf0bc574a890515ce5f0b921b03f5d03b5a55c567fa5667c66855487a79c147
title: Loyalty Program Process Rule Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-program-process-rule-action.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbcf0c37edf32ebb765b3a9b7ecce5d9ee6fa804b827f050654c92e2a9c61791
products:
  - Loyalty Management
---

# Loyalty Program Process Rule Action

Output representation of the loyalty program process rule action.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionParameters`|[Loyalty Program Process Rule Action Parameter](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-action-parameter.md)[]|The list of parameters of the action.|Small, 55.0|55.0|
|`actionType`|String|The type of action in the loyalty program process rule.|Small, 55.0|55.0|
|`decisionTable​Name`|String|The name of the decision table being executed with the action.|Small, 55.0|55.0|
|`errorMessage`|String|The message stating the reason for error, if any.|Small, 55.0|55.0|
|`flowDefinition​Name`|String|The name of the flow definition that is run with the action.|Small, 55.0|55.0|
|`sequenceNumber`|Integer|The sequence number of a rule step in the process rule.|Small, 55.0|55.0|
|`status`|String|The status of the loyalty program process rule step execution. Possible values are `CriteriaNotMet`, `Failed`, or `Success`.|Small, 55.0|55.0|
|`stepName`|String|The name of the step in the loyalty program process rule.|Small, 55.0|55.0|
|`stepType`|String|Specifies the type of step in the loyalty program process rule. Possible values are `Action`, `Condition`, `ConditionGroup`, or `DefaultPath`.|Small, 55.0|55.0|

Possible values are:

-   `AssignParameterValues`
-   `CreditPoints`
-   `DeditPoints`
-   `GetMemberAttributesValues`
-   `GetMemberPointBalance`
-   `GetMemberTier`
-   `GetOutputsFromDecisionTable`
-   `IncreaseUsageForCumulativePromotion`
-   `IssueVoucher`
-   `RunFlow`
-   `UpdateCurrentValueForMemberAttribute`
-   `UpdateUsageForCumulativePromotion`

