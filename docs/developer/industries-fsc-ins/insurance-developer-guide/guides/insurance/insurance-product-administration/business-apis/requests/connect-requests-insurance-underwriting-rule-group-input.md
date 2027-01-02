---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e83c971cc592d9fe29d579d25178f24452b7799689588d8bc7e09e6a7f805e2
title: Insurance Underwriting Rule Group Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/requests/connect-requests-insurance-underwriting-rule-group-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-underwriting-rule-group-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4828d82b9d48e2cbc0527a8e2830be3e7d998f1fd0efa0c99a833c5c9e44ae4a
products:
  - Insurance
---

# Insurance Underwriting Rule Group Input

Input representation details of the insurance underwriting rule group.

## JSON Example


```nolang

       "underwritingRuleGroup": {
       "underwritingRuleGroupId": "1KQ000000MKJIK", // Optional,
       // if underwritingRuleGroupId exist, then use it as parent instead of create a new record.
       "stageTransitionId": "0jjDR00000000VGAAA", // State Transition id.
       "stageTransitionName": "Draft to Approved",
       "objectType": "Quote",
       "recordType": "--Master--",
       "fromStage": "Draft",
       "toStage": "Approved",
       "rootProductId": "01tDR000000EMslYAG" // Auto Gold.
       "criteriaExpression": "1" // Exmple "(1 AND 2) OR 3" if more than 1 rules.
       }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteriaExpression`|String|Criteria Expression for the underwriting rule group. For example, (1 AND 2) OR 3.|Required|63.0|
|`fromStage`|String|Name of the stage the record is moving from.|Optional|63.0|
|`objectType`|String|Object type for which the underwriting rule group is defined.|Required|63.0|
|`recordType`|String|Record type associated with the object type for which the underwriting rule group is defined.|Optional|63.0|
|`rootProductId`|String|ID of the root product.|Required|63.0|
|`ruleEngineType`|String|Engine type to use for underwriting rules. Valid values are:<ul><li>`BusinessRuleEngine`</li><li>`ConstraintEngine`—If set to `ConstraintEngine`, the response includes `lineItemIds` and `lineItemDetails` for which the rule evaluates successfully. If the rule evaluation fails, these fields are shown empty. See, [Insurance Underwriting Rule Result](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_insurance_underwriting_rule_result_output.htm).</li></ul><br/>The default value is `BusinessRuleEngine`.|Optional|67.0|
|`rulesetStatus`|String|Status of the dynamic ruleset. Possible values are:<ul><li>`Active`</li><li>`Inactive`</li><li>`Draft`</li></ul>|Required|63.0|
|`stageTransitionId`|String|ID of the stage transition.|Required|63.0|
|`stageTransitionName`|String|Name of the source stage transition.|Optional|63.0|
|`toStage`|String|Name of the stage the record is moving to.|Optional|63.0|
|`underwritingRuleGroupId`|String|ID of the underwriting rule group.|Optional|63.0|

