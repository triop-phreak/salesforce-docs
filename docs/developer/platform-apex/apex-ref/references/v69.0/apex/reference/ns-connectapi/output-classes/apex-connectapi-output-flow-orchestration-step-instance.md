---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b22fd2d5ffb53fd0e9f63b8364710ef6e2a45780ad4a7edc2651106cec28a9dd
title: ConnectApi.OrchestrationStepInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-step-instance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-orchestration-step-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36296d9977f6d858721c36639a8b1a6e5bc42dacbea9d8ba4223797572954b6f
products:
  - Salesforce Platform
---

# ConnectApi.OrchestrationStepInstance

Orchestration step instance.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`assignedTo`|String|The ID of the user, group, or queue that's assigned to a work item.|63.0|
|`assigneeType`|String|The assignee type associated with a work item. Valid values are: <ul><li>Group</li><li>Invalid</li><li>Queue</li><li>User</li></ul>|63.0|
|`comments`|String|The string stored in an output variable with the API name of Comments from a flow called by a completed orchestration step.|63.0|
|`completedBy`|String|The user ID of the user who completed the work item.|63.0|
|`completionTime`|String|The duration of the step in seconds.|63.0|
|`description`|String|The description associated with the orchestration step.|63.0|
|`id`|String|ID of the orchestration step instance.|54.0|
|`label`|String|Orchestration step instance label.|54.0|
|`name`|String|Orchestration step instance name.|54.0|
|`status`|[`ConnectApi.​Orchestration​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorchestrationinstancestatus)|Status of the orchestration instance. Values are:<ul><li>`Canceled`</li><li>`Completed`</li><li>`Discontinued`</li><li>`Error`</li><li>`InProgress`</li><li>`NotStarted`</li><li>`Suspended`</li></ul>|54.0|
|`stepType`|[`ConnectApi.​Orchestration​StepType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorchestrationsteptype)|Type of orchestration step. Values are:<ul><li>`AsynchronousBackgroundStep`</li><li>`ApprovalStep`</li><li>`BackgroundStep`</li><li>`InteractiveStep`</li><li>`ManagedContentRoleInteractiveStep`</li><li>`ManagedContentVariantAutoPublishBackgroundStep`</li><li>`ManagedContentVariantAutoUnpublishBackgroundStep`</li><li>`ManagedContentVariantSetLock​BackgroundStep`</li><li>`ManagedContentVariantSetReady​BackgroundStep`</li><li>`MuleSoftStep`</li></ul>|54.0|
|`workItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Orchestration​WorkItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-orchestration-work-item.md)>|Orchestration step instance work items.|54.0|

**See Also**  


-   [ConnectApi.OrchestrationStageInstance](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-flow-orchestration-stage-instance.md)

