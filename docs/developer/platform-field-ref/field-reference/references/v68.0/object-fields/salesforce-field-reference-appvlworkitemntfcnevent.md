---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 170d6de2d2dfe0c84961fdee71ffe638fa02787bfcb01b80a7839bacbf89d212
title: AppvlWorkItemNtfcnEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appvlworkitemntfcnevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appvlworkitemntfcnevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 336a19920abb2d91c890ab9a682d52ed0c4b117ff1ff0753842a797f7d10dc95
products:
  - Salesforce Platform
---

# AppvlWorkItemNtfcnEvent

Tracks the asynchronous management of notification systems in Advanced Approvals. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AppvlWorkItemNtfcnEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalFlowApiName`|Approval Flow API Name|string| |80| | |
|`ApprovalStepApiName`|Approval Step API Name|string| |80| | |
|`ApprovalWorkItemId`|ApprovalWorkItem ID|reference| |18| | |
|`ApprovalWorkItemName`|Approval Work Item Name|string| |80| | |
|`CorrelationIdentifier`|Correlation Identifier|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`NotificationAssigneeId`|NotificationAssignee ID|reference| |18| | |
|`NotificationBody`|Notification Body|string| |40| | |
|`NotificationChannel`|Notification Channel|string| |50| | |
|`NotificationReason`|Notification Reason|string| |50| | |
|`NotificationSubject`|Notification Subject|string| |40| | |
|`RelatedRecordIdentifier`|Related Record Identifier|string| |20| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |40| | |

