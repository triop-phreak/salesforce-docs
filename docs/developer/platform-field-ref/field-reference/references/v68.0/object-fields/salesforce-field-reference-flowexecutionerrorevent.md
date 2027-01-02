---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1479e18e444e87ac3ae217c269daf0d3bc1ebdeefa3272ec2f24daf685f230bc
title: FlowExecutionErrorEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowexecutionerrorevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowexecutionerrorevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61b109c75b8705f422345bc5e00f7328a05b103c64a0bc0d1e93cb00fa43e06c
products:
  - Salesforce Platform
---

# FlowExecutionErrorEvent

Notifies subscribers of errors related to screen flow executions. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FlowExecutionErrorEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContextObject`|Context Object|string| |255| | |
|`ContextRecordId`|Context Record ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ElementApiName`|Flow Element API Name|string| |80| | |
|`ElementType`|Flow Element Type|string| |50| | |
|`ErrorId`|Flow Error ID|string| |50| | |
|`ErrorMessage`|Flow Error Message|string| |1000| | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventType`|Flow Event Type|string| |40| | |
|`EventUuid`|Event UUID|string| |36| | |
|`ExtendedErrorCode`|Extended Error Code|string| |255| | |
|`FlowApiName`|Flow API Name|string| |255| | |
|`FlowExecutionEndDate`|Flow Execution End Date|datetime| | | | |
|`FlowExecutionStartDate`|Flow Execution Start Date|datetime| | | | |
|`FlowNamespace`|Flow Namespace|string| |15| | |
|`FlowVersionId`|Flow Version ID|string| |255| | |
|`FlowVersionNumber`|Flow Version Number|int|9| | | |
|`InterviewBatchId`|Flow Interview Batch ID|string| |40| | |
|`InterviewGuid`|Flow Interview Guid|string| |255| | |
|`InterviewRequestId`|Flow Interview Request ID|string| |18| | |
|`InterviewStartDate`|Flow Interview Start Date|datetime| | | | |
|`InterviewStartedById`|Flow Interview Started By ID|reference| |18| | |
|`ProcessType`|Process Type|string| |40| | |
|`RelatedRecordId`|Related Record ID|string| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`StageQualifiedApiName`|Flow Stage Qualified API Name|string| |360| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |80| | |

