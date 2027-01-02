---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a5e5affa5826ef784271bf544029fa25b599d15de4b77c6ff4392b3b4085af3
title: Insurance Update Underwriting Rules Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/requests/connect-requests-insurance-update-underwriting-rules-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-update-underwriting-rules-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6aee5ab7fbf5a3b069e6708b3d3c63f768e4e6b09355fb83ef217cdfa924a18
products:
  - Insurance
---

# Insurance Update Underwriting Rules Input

Update Underwriting Rule Input Representation

## JSON Example


```nolang
{
       "name": "Automatically Approve Quote",
       "apiName": "approveQuoteBasedonComprehensiveCoverageDeductibles",
       "effectiveFromDate": "2024-05-30T10:30:00",
       "effectiveToDate": "2024-11-01T10:30:00",
       "productPath": "01tDR000000EMslYAG/11BDR00000000T72AI", // "Auto Gold/Auto Vehicle"
       "ruleCriteria": [ // ruleCrieteria will be replaced as a whole. Updating only one condition is not supported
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
       // EvaluationSuccessTaskGroup and EvaluationFailureTaskGroup are opitional
       // Fulfillment plan design time entities will be created.
       "EvaluationSuccessTaskGroup": // Create FulfillmentStepDefinitionGroup records
       {
       "name": "QuoteApproveSuccessTaskGroup",
       "taks": [ // create FulfillmentStepDefinition records
       {
       "name": "KYC check flow", // FulfillmentStepDefinition API Names
       "type": "AutoTask",// FulfillmentStepDefinition type
       "flowApiName": "KYC check flow", // Flow API Names
       }
       ]
       },
       "EvaluationFailureTaskGroup": //Similar to EvaluationSuccessTaskGroup
       {
       "name": "QuoteApproveFailureTaskGroup",
       "taks": [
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
|`description`|String|Description of the underwriting rule.|Optional|63.0|
|`effectiveFromDate`|String|Date from which the underwriting rule is effective.|Optional|63.0|
|`effectiveToDate`|String|Date until which the underwriting rule is effective.|Optional|63.0|
|`evaluationFailureTaskGroup`|[Evaluation Task Group Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-evaluation-task-group-input.md)[]|Input details for failed evaluation tasks.|Optional|63.0|
|`evaluationSuccessTaskGroup`|[Evaluation Task Group Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-evaluation-task-group-input.md)[]|Input details for successful evaluation tasks.|Optional|63.0|
|`name`|String|Name of the underwriting rule.|Optional|63.0|
|`productPath`|String|Name of the product path.|Optional|63.0|
|`ruleCriteria`|[Insurance Rule Criteria Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-rule-criteria-input.md)[]|Rule criteria for the underwriting rule.|Required|63.0|
|`status`|String|Status of the underwriting rule. Possible values are:<ul><li>`Active`</li><li>`Inactive`</li><li>`Draft`</li></ul>|Optional|63.0|

