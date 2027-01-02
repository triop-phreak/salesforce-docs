---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7020f496e726cad769acc8c994fe8a07639bc23e59e04a39c53763e43e0ad903
title: Insurance Create Underwriting Rules Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/requests/connect-requests-insurance-create-underwriting-rules-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-create-underwriting-rules-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af225e40a0686fddd9ac2a32b59c55aa2ec735b7d0e54d6a72e1a105b3b64f10
products:
  - Insurance
---

# Insurance Create Underwriting Rules Input

Create Underwriting Rule Input Representation

## JSON Example


```nolang
{
       "name": "Automatically Approve Quote",
       "apiName": "approveQuoteBasedonComprehensiveCoverageDeductibles",
       "effectiveFromDate": "2024-05-30T10:30:00",
       "effectiveToDate": "2024-11-01T10:30:00",
       "status": "Draft",
       "description": "Rule description”,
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
       "ruleKey": "UW__autoSilver__DraftToApproved__VehicleValueLessThan200K"
       "criteriaExpression": "1" // Exmple "(1 AND 2) OR 3" if more than 1 rules.
       }
       "productPath": "01tDR000000EMslYAG/11BDR00000000T72AI", // "Auto Gold/Auto Vehicle"
       "sequence": 1,
       "ruleCriteria": [
       {
       "conditions": [
       {
       "contextTagName": "SalesTransactionItemAttribute",
       "operator": "LessThan",
       "conditionIndex": 1,
       "attributeName": "Annual Milage",
       "attributePicklistValueId": null,
       "type": "Attribute",
       "attributeId": "0tjDR00000000VGYAY",
       "dataType": "Number",
       "values": [
       "50000"
       ]
       }
       ],
       "rootObjectId": "01tDR000000EMslYAG", // Auto Gold.
       "productRelatedComponent" : // Need More details on it.
       "criteriaIndex": 1,
       "sourceContextTagName": "ProductBasedOn",
       "sourceOperator": "Equals",
       "sourceDataType": "String",
       "sourceValues": [
       "11BDR00000000T72AI" // Auto Vehicle.
       ]
       },
       {
       "conditions": [
       {
       "contextTagName": "SalesTransactionItemAttribute",
       "operator": "LessThan",
       "conditionIndex": 1,
       "attributeName": "Comprehensive Deductible",
       "type": "Attribute",
       "attributePicklistValueId": null,
       "attributeId": "0tjDR00000000UaYAI",
       "dataType": "Number",
       "values": [
       "$5000"
       ]
       }
       ],
       "rootObjectId": "01tDR000000EMslYAG", // Auto Bundle
       "productRelatedComponent" : // Need More details on it.
       "criteriaIndex": 2,
       "sourceContextTagName": "Product",
       "sourceOperator": "Equals",
       "sourceDataType": "String",
       "sourceValues": [
       "01tDR000000EMsoYAG" // Comprehensive Product.
       ]
       }
       ],
       // EvaluationSuccessTaskGroup and EvaluationFailureTaskGroup are optional
       // Fulfillment plan design time entities will be created.
       "evaluationSuccessTaskGroup": // Create FulfillmentStepDefinitionGroup records
       {
       "name": "QuoteApproveSuccessTaskGroup",
       "tasks": [ // create FulfillmentStepDefinition records
       {
       "name": "KYC check flow", // FulfillmentStepDefinition API Names
       "type": "AutoTask",// FulfillmentStepDefinition type
       "flowApiName": "KYC check flow", // Flow API Names
       }
       ]
       },
       "evaluationFailureTaskGroup": //Similar to EvaluationSuccessTaskGroup
       {
       "name": "QuoteApproveFailureTaskGroup",
       "tasks": [
       {
       "name": "Vehicle ineligible",
       "type": "AutoTask",
       "flowApiName": "Mail Notification - Vehicle ineligible",
       }
       ]
       }
       }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`apiName`|String|Unique API name of the underwriting rule.|Required|63.0|
|`description`|String|Description of the underwriting rule|Optional|63.0|
|`effectiveFromDate`|String|Date from which the underwriting rule is effective.|Required|63.0|
|`effectiveToDate`|String|Date until which the underwriting rule is effective.|Optional|63.0|
|`evaluationFailureTaskGroup`|[Evaluation Task Group Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-evaluation-task-group-input.md)[]|Input details for failed evaluation tasks.|Optional|63.0|
|`evaluationSuccessTaskGroup`|[Evaluation Task Group Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-evaluation-task-group-input.md)[]|Input details for successful evaluation tasks.|Optional|63.0|
|`name`|String|Name of the underwriting rule|Required|63.0|
|`productPath`|String|Name of the product path.|Required|63.0|
|`ruleCriteria`|[Insurance Rule Criteria Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-rule-criteria-input.md)[]|Rule criteria for the underwriting rule.|Required|63.0|
|`ruleKey`|String|Unique key for the variable defined in CML (Constraint Modeling Language) that represents the constraint for the insurance product clause. The format must be \`UW\_\_\<productCode>\_\_\<stageTransitionName>\_\_\<ruleApiName>\`. <br/>If not specified, the API generates the rule key based on the defined product clause.|Optional|67.0|
|`status`|String|Status of the underwriting rule. Possible values are:<ul><li>`Active`</li><li>`Inactive`</li><li>`Draft`</li></ul>|Optional|63.0|
|`underwritingRuleGroup`|[Insurance Underwriting Rule Group Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-underwriting-rule-group-input.md)[]|The UnderwritingRuleGroup input data.|Required|63.0|

