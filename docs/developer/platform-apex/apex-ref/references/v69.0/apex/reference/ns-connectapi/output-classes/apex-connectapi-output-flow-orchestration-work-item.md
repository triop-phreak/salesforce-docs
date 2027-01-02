---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f43c6cbcd3b1216d5fd456c241d8472cb1e936dbcf5e81a71da1fb70b61dbfba
title: ConnectApi.OrchestrationWorkItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-work-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-orchestration-work-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c90dc51bdd5b0047e5d1b583cebac1bcf40b363802b1baff6496cd3c4517e609
products:
  - Salesforce Platform
---

# ConnectApi.OrchestrationWorkItem

Orchestration work item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`assigneeId`|String|ID of the assignee for the orchestration work item.|54.0|
|`createdDate`|Datetime|Date when the orchestration work item was created.|61.0|
|`description`|String|Description of the orchestration work item.|54.0|
|`flowType`|String|Flow type of the orchestration that created the orchestration work item.|62.0|
|`id`|String|ID of the orchestration work item.|54.0|
|`label`|String|Label key for the orchestration work item.|54.0|
|`lastModifiedDate`|Datetime|Date when the work item was last modified.|61.0|
|`relatedRecordId`|String|ID of the record the orchestration work item is related to.|54.0|
|`screenFlow​DeveloperName`|String|Developer name of the screen flow to start when assignees work on the orchestration work item.|54.0|
|`screenFlowId`|String|ID of the screen flow to start when assignees work on the orchestration work item.|54.0|
|`screenFlowInputs`|String|Input parameters for the screen flow.|54.0|
|`status`|[`ConnectApi.​OrchestrationWork​ItemStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorchestrationworkitemstatus)|Status of the orchestration work item. Values are:<ul><li>`Assigned`</li><li>`Completed`</li></ul>|54.0|

**See Also**  


-   [ConnectApi.OrchestrationStepInstance](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-step-instance.md)

