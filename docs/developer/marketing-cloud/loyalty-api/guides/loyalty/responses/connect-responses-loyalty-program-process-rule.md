---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd9ea8ef27e433daca41830e7a355a102f0dce46cd8e169327da9aec18d3f2ab
title: Loyalty Program Process Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-program-process-rule.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9162f9b1c5b0d457ba277ef6c2377f98a490a0f5f4a6574df572f48aeae7665
products:
  - Loyalty Management
---

# Loyalty Program Process Rule

Output representation of the loyalty program process rules.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionResultSummary`|Various|The result provided by each action that processed the transaction journals. The type of action must be configured in the loyalty program process rule.|Small, 55.0|55.0|
|`errorMessage`|String|The message stating the reason for error, if any.|Small, 55.0|55.0|
|`executionStatus`|String|The execution status of the loyalty program process rule. Valid values are `CriteriaNotMet`, `Failed`, or `Success`.|Small, 55.0|55.0|
|`executionSummary`|[Summary](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-summary.md)|The summary of how the loyalty program process rules processed the transaction journals.|Small, 55.0|55.0|
|`previousRuleName`|String|The name of the loyalty program process rule that processed the transaction journals before the current loyalty program process rule.|Small, 55.0|55.0|
|`processRuleName`|String|The name of the loyalty program process rule that processed the transaction journals.|Small, 55.0|55.0|
|`promotionName`|String|The name of the loyalty program promotion associated with the rule.|Small, 55.0|55.0|
|`ruleSteps`|Various|A list of steps that are part of the loyalty process process rules.|Small, 55.0|55.0|

actionResultSummary values:

-   `CreditPoints`—Credit loyalty points to a specified loyalty program member’s balance. See [Credit Points Action Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-credit-points-action-output.md).
-   `DebitPoints`—Debit loyalty points from a specified loyalty program member’s balance. See [Debit Points Action Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-debit-points-action-output.md).
-   `IssueVoucher`—Issue a voucher for a loyalty program member. See [Issue Voucher Action Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-issue-voucher-action-output.md).
-   `UpdateUsageForCumulativePromotion`—Update the progress made by a loyalty program member towards attaining a cumulative type promotion. See [Update Cumulative Action Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-update-cumulative-usage-action-output.md).

ruleSteps values:

-   `Action`—Loyalty program process rule action. See [Loyalty Program Process Rule Action](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-action.md).
-   `Condition`—Loyalty program process rule condition. See [Loyalty Program Process Rule Condition](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-condition.md).
-   `ConditionGroup`—Loyalty program process rule condition group. See [Loyalty Program Process Rule Condition Group](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-condition-group.md).
-   `DefaultPath`

