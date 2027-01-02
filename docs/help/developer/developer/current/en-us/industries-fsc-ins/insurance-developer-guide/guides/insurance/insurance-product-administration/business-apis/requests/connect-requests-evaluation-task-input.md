---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d5633749cf92e8b79b77360d41b162558ed493b8bacad650c24b0379607ca93
title: Evaluation Task Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/requests/connect-requests-evaluation-task-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-evaluation-task-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 861de6bc70fc187ba4109f954169437cffd86e8b2319e442a40b69610303f7f8
products:
  - Insurance
---

# Evaluation Task Input

Input representation details of the evaluation task.

## JSON Example


```nolang

       "tasks": [
       {
       "name": "Vehicle ineligible",
       "type": "AutoTask",
       "flowApiName": "Mail Notification - Vehicle ineligible",
       }
       ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowApiName`|String|API name of the associated flow when the task type is `AutoTask.`.|Required|63.0|
|`name`|String|Name of the evaluation task.|Required|63.0|
|`type`|String|Type of the evaluation task. Possible values are:<ul><li>`AutoTask`</li><li>`Manual`</li></ul>|Required|63.0|

