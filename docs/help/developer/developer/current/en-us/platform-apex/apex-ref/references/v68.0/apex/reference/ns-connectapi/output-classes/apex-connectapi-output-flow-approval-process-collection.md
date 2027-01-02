---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0ba3b48ee7026dd68d45d8a03fbc6b4bd4e1f05625494cddb66676e10e8a039
title: ConnectApi.FlowApprovalProcessCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-flow-approval-process-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-flow-approval-process-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2744cc33284a316b4549d7154cd2aa20f286866f6896d9db31e4ae0f4f31ad78
products:
  - Salesforce Platform
---

# ConnectApi.FlowApprovalProcessCollection

The results of requesting a flow approval status.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`flowApproval​Processes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`ConnectApi.​FlowApproval​Process`>|A list of flow approval processes retrieved with the specified process names and related record ID.|66.0|
|`relatedRecordId`|String|The ID of the related record associated with the approval submission.|66.0|

**See Also**  


-   [getFlowApprovalProcessWithStatus(relatedRecordId, processNames)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-flowapprovalprocesses-static-methods.md#getflowapprovalprocesswithstatusrelatedrecordid-processnames)

