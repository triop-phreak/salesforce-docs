---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f6561e5a05cbfe6f57e85b2d2267d57f3274a0f045779e748d46889aa113afa
title: ConnectApi.OrchestrationStageInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-stage-instance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-orchestration-stage-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d46e9b582babe7999873dd7f8e68ebc821c4e1661908decad5c0c4ac3c8f033
products:
  - Salesforce Platform
---

# ConnectApi.OrchestrationStageInstance

Orchestration stage instance.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`completionTime`|String|The duration of the stage in seconds.|63.0|
|`id`|String|ID of the orchestration stage instance.|54.0|
|`label`|String|Orchestration stage instance label.|54.0|
|`name`|String|Orchestration stage instance name.|54.0|
|`status`|[`ConnectApi.​Orchestration​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorchestrationinstancestatus)|Status of the orchestration instance. Values are:<ul><li>`Canceled`</li><li>`Completed`</li><li>`Discontinued`</li><li>`Error`</li><li>`InProgress`</li><li>`NotStarted`</li><li>`Suspended`</li></ul>|54.0|
|`stepInstances`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrchestrationStep​Instance`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-orchestration-step-instance.md)>|Orchestration stage instance steps.|54.0|

**See Also**  


-   [ConnectApi.OrchestrationInstance](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-instance.md)

