---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b34c41b70bb461b14dad8b9b23587e21dc9cd305f16ada2295c3bc8765b25bd9
title: Procedure Plan Evaluation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-evaluation-result.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-evaluation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9454c5b90f728ff68b1eb7db0bb8786ad6c70d60fe35ebf351f68cb4266e548c
products:
  - Revenue Cloud
---

# Procedure Plan Evaluation Result

Output representation of the evaluation result of a procedure plan definition.

## JSON Example


```nolang
    "result":{
    "contextDefinition":"11ODU00000008Sw2AI",
    "procedurePlanSections":[]
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`context​Definition`|String|Context definition that’s associated with the procedure plan evaluation.|Small, 62.0|62.0|
|`procedure​PlanSections`|[Procedure Plan Section Evaluation Runtime](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-section-evaluation-runtime.md)[]|Results from the procedure plan evaluation.|Small, 62.0|62.0|

