---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 844def6f3d17eb967672e27ac42c3334fbfe2a9092b766b167fbb91931f59474
title: ConnectApi.ApprovalAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-approval-attach.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-attach.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9f23ea31b62ba6634b3218d99c3b50a1bb289cfb431247006098401d6299f78
products:
  - Salesforce Platform
---

# ConnectApi.ApprovalAttachment

Attach an approval to a feed item.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.ApprovalCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-capability.md#connectapiapprovalcapability) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|String|A work item ID.|28.0–31.0|
|`postTemplateFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ApprovalPostTemplateField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-post.md#connectapiapprovalposttemplatefield)>|Collection of approval post template fields|28.0–31.0|
|`process​InstanceStepId`|String|An approval step ID.|30.0–31.0|
|`status`|`ConnectApi.​WorkflowProcess​Status` Enum|Status of a workflow process.<ul><li>`Approved`</li><li>`Fault`</li><li>`Held`</li><li>`NoResponse`</li><li>`Pending`</li><li>`Reassigned`</li><li>`Rejected`</li><li>`Removed`</li><li>`Started`</li></ul>|28.0–31.0|

