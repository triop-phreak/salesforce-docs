---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85543ac76fc67ec6fea29c3b72ad892e91b5b2c31ac62477ea980456b5495f80
title: ConnectApi.OrchestrationInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-instance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-orchestration-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54a4ff30fab19b3416a99bb71d561f5b8bb3306e82c9ce00775c9564ae03accd
products:
  - Salesforce Platform
---

# ConnectApi.OrchestrationInstance

Orchestration instance.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`flowDefinition​DeveloperName`|String|Developer name of the flow definition.|54.0|
|`flowDefinitionId`|String|ID of the flow definition.|54.0|
|`flowDefinitionName`|String|Name of the flow definition.|54.0|
|`id`|String|ID of the orchestration instance.|54.0|
|`interviewId`|String|ID of the interview to resume.|54.0|
|`stageInstances`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrchestrationStage​Instance`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-orchestration-stage-instance.md)>|Orchestration stage instances.|54.0|
|`status`|[`ConnectApi.​Orchestration​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorchestrationinstancestatus)|Status of the orchestration instance. Values are:<ul><li>`Canceled`</li><li>`Completed`</li><li>`Discontinued`</li><li>`Error`</li><li>`InProgress`</li><li>`NotStarted`</li><li>`Suspended`</li></ul>|54.0|

**See Also**  


-   [ConnectApi.OrchestrationInstanceCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-instance-collection.md)
-   [getOrchestrationInstanceCollection(relatedRecordId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-orchestration-static-methods.md#getorchestrationinstancecollectionrelatedrecordid)
-   [getOrchestrationInstanceCollection(relatedRecordId, relatedOrchestrationId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-orchestration-static-methods.md#getorchestrationinstancecollectionrelatedrecordid-relatedorchestrationid)

