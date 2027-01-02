---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 181ee5344cfa3d9b9d04e5e39d17eacca387a70619de218c6fc7ce977568fc58
title: Procedure Plan Evaluation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-evaluation-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-evaluation-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce96b30e9f111648124d77187c78434a3aea0b2330e3318be1fdd148baa6dd6c
products:
  - Revenue Cloud
---

# Procedure Plan Evaluation Response

Output representation of the evaluation details of a procedure plan definition.

## JSON Example


```nolang
  {
  "isSuccess":true,
  "procedurePlanEvaluations":[
  {
    "errorMessage":"",
    "id":"a01DU000000BylcYAC",
    "isSuccess":true,
    "primaryObject":"SignallingCustomEvaluation__c",
    "result":{
    "contextDefinition":"11ODU00000008Sw2AI",
    "procedurePlanSections":[]
  }
  }
  ]
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Message indicating the error details, if any.|Small, 62.0|62.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|
|`procedure​PlanDefinition​Name`|String|Name of the procedure plan definition.|Small, 62.0|62.0|
|`procedure​Plan​Evaluations`|[Procedure Plan Evaluation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-evaluation.md)[]|Evaluation details of the procedure plan.|Small, 62.0|62.0|

