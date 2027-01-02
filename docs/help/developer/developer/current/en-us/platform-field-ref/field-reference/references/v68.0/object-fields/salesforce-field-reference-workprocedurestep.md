---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a976f165cce4a8ef6ea9df7f43475b7ae908db071cb4509fe58e7d1ea9373fc
title: WorkProcedureStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workprocedurestep.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workprocedurestep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 601398171b62a9a403d921805a7518c5e6802cced16e96ed581d66fd2dbf1576
products:
  - Salesforce Platform
---

# WorkProcedureStep

Represents information about the work type that's a part of a work procedure.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see WorkProcedureStep in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedFlowName`|Associated Flow Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Work Procedure Step ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadTime`|Lead Time|int|9| | | |
|`LeadTimeUnitType`|Lead Time Unit Type|picklist| |255| | |
|`Name`|Work Procedure Step Name|string| |255| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WorkProcedureId`|Work Procedure ID|reference| |18| | |
|`WorkTypeId`|Work Type ID|reference| |18| | |

## WorkProcedureStepFeed

Feed tracking for WorkProcedureStep.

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

## WorkProcedureStepHistory

History for tracked fields of WorkProcedureStep.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Work Procedure Step History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WorkProcedureStepId`|Work Procedure Step ID|reference| |18| | |

