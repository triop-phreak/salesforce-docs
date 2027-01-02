---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ff855e873745621eaa2852800f99cbc6265515a5d26b37855fc673845153212
title: CareTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-caretask.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-caretask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a60d2f393136808bdbb50ecc806a81cb33e73152a8be55e15c88a5f75328f78a
products:
  - Salesforce Platform
---

# CareTask

Represents additional information about a healthcare-related task such as process status, beneficiary, and related tasks. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareTask in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCodeId`|Action Code ID|reference| |18| | |
|`ActualEndDate`|Actual End Date|datetime| | | | |
|`ActualStartDate`|Actual Start Date|datetime| | | | |
|`BeneficiaryId`|Beneficiary ID|reference| |18| | |
|`ClinicalEncounterId`|Clinical Encounter ID|reference| |18| | |
|`ContentResource`|Content Resource|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpectedEndDate`|Expected End Date|datetime| | | | |
|`ExpectedStartDate`|Expected Start Date|datetime| | | | |
|`ExtlTaskDefIdentifier`|External Task Definition Identifier|string| |255| | |
|`GroupIdentifier`|Group Identifier|string| |255| | |
|`Id`|Care Task ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnedById`|Owned By ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentCareTaskId`|Care Task ID|reference| |18| | |
|`ProcessStatusId`|Process Status ID|reference| |18| | |
|`RequestedById`|Requested By ID|reference| |18| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`ShouldIgnore`|Ignore|boolean| | | | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModifiedDateTime`|Source System Modified Date|datetime| | | | |
|`SourceSystemName`|Source System Name|string| |255| | |
|`StatusReason`|Status Reason|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskId`|Activity ID|reference| |18| | |

## CareTaskFeed

Feed tracking for CareTask.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## CareTaskHistory

History for tracked fields of CareTask.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareTaskId`|Care Task ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Task History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CareTaskShare

Sharing for CareTask.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

