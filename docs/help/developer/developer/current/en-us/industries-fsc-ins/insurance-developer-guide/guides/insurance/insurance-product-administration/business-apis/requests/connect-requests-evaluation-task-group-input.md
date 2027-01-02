---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ebbeb368cf676c8f3663799bebf75138b762011ecd40fd4cd72a30dc213f7c5
title: Evaluation Task Group Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/requests/connect-requests-evaluation-task-group-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-evaluation-task-group-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7dce4dda36093ce0fc300a988df3e790ea495511412a251e940490c0963e637
products:
  - Insurance
---

# Evaluation Task Group Input

Input representation details of the evaluation task group.

## JSON Example


```nolang
// EvaluationSuccessTaskGroup and EvaluationFailureTaskGroup are opitional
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|Name of the evaluation task group.|Required|63.0|
|`tasks`|[Evaluation Task Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-evaluation-task-input.md)[]|List of tasks to be executed for this evaluation task group.|Required|63.0|

