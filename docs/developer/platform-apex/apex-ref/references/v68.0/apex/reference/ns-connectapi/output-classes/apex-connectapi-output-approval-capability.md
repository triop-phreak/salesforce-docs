---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc0915e04941ad7fa6e2510d35df6fa1f374bc857a5379328959cfd140ec9bd2
title: ConnectApi.ApprovalCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-approval-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b23879c27a02bdd5575e5a0bbed7065d1ad1894bf0c16ff7bb2c6c653b1b5076
products:
  - Salesforce Platform
---

# ConnectApi.ApprovalCapability

If a feed element has this capability, it includes information about an approval.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`id`|String|The work item ID. The work item ID is `null` if there isn’t a pending work item associated with the approval record.|32.0|
|`postTemplate​Fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​ApprovalPost​TemplateField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-post.md#connectapiapprovalposttemplatefield)>|The details of the approval post template field.|32.0|
|`processInstance​StepId`|String|The process instance step ID. The associated record represents one step in an approval process.|32.0|
|`status`|[`ConnectApi.​WorkflowProcess​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiworkflowprocessstatus)|The status of the approval.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

