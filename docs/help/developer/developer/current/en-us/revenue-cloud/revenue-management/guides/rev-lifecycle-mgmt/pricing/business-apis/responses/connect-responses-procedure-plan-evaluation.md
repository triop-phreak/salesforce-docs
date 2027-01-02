---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c9315a92cfc91e4d093d3d777685aed68e29ba562c1e2a47199165bd53c2fd5
title: Procedure Plan Evaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-evaluation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-evaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5ebf258b729bd4893cf3fb18e34e73005aab7e3dca9c9c0d5d6fb1085e65614
products:
  - Revenue Cloud
---

# Procedure Plan Evaluation

Output representation of the evaluation details of a procedure plan definition.

## JSON Example


```nolang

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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Message indicating the error details, if any.|Small, 62.0|62.0|
|`id`|String|ID of the object used for evaluation.|Small, 62.0|62.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|
|`primaryObject`|String|Name of the object used for evaluation.|Small, 62.0|62.0|
|`result`|[Procedure Plan Evaluation Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-evaluation-result.md)[]|Results from the procedure plan evaluation.|Small, 62.0|62.0|

