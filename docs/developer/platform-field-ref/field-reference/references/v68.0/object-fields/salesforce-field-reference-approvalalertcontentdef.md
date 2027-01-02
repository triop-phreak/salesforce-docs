---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5fbe877c2f39958bed473f22dd4b570b8be6d5d94b528cc66de6bf1b7ec872b
title: ApprovalAlertContentDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-approvalalertcontentdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-approvalalertcontentdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a65011fb3a15aa3895c706aa5a91dc7bd8221fd14e5da19ce3bcbf74defa7d33
products:
  - Salesforce Platform
---

# ApprovalAlertContentDef

Represents the mapping that links specific user-created email templates to different notification events such as initial assignment or reassignment within an Advanced Approvals flow. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApprovalAlertContentDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_approvalalertcontentdef.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalFlowApiName`|Approval Flow API Name|string| |255| | |
|`ApprovalStepApiName`|Approval Step API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`Id`|Approval Alert Content Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NotificationReason`|Notification Reason|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ApprovalAlertContentDefHistory

History for tracked fields of ApprovalAlertContentDef.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalAlertContentDefId`|Approval Alert Content Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Approval Alert Content Definition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

