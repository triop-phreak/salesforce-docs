---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02b081ba074beae1bedf0d15db5b288ea857740acc904f5f06967875941164b1
title: ConnectApi.FlowApprovalProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-flow-approval-process.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-approval-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b0bce120c78ce9fadc18e0cc0b55d72a2ee479356f40bbbc422272370479b8d
products:
  - Salesforce Platform
---

# ConnectApi.FlowApprovalProcess

Details about a flow approval process, its status, and available actions.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`approvalProcess​Name`|String|The name of the flow approval process.|66.0|
|`availableActions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FlowApproval​ProcessAction`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-approval-process-action.md)>|Available actions for the flow approval process.|66.0|
|`isApproval​InProgress`|Boolean|Specifies whether one or more approval submissions are in progress (`true`) or not (`false`).|66.0|

**See Also**  


-   [ConnectApi.FlowApprovalProcessCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-flow-approval-process-collection.md)

