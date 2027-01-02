---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ca75a8c663af83b93db2215dbcc6f7e323b9921d439bbd5c88c85cc869b0c86
title: Territory2Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-territory2model.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-territory2model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71872deb78a137506edd70e2bda9c21c04e1aea63e9bc578d09cbb95904582a9
products:
  - Salesforce Platform
---

# Territory2Model

Represents a territory model. Available if Sales Territories has been enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Territory2Model](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2model.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivatedDate`|Activated Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeactivatedDate`|Deactivated Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Territory Model ID|id| |18| | |
|`IsCloneSource`|Clone source|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOppUnassignmentDone`|Whether the job that archives opportunity unassignment PK chunking has finished for a territory model|boolean| | | | |
|`IsSharingGroupDeleteDone`|Whether the job that archives deleted sharing groups has finished for a territory model|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastOppTerrAssignEndDate`|Last successful opportunity territory assignment date|datetime| | | | |
|`LastRunRulesEndDate`|Last successful model realign date|datetime| | | | |
|`Name`|Label|string| |80| | |
|`State`|State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## Territory2ModelFeed

Feed tracking for Territory2Model.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## Territory2ModelHistory

Represents the history of changes to the values in the fields on a territory model. Available if Sales Territories has been enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Territory2ModelHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2modelhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Territory Model History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`Territory2ModelId`|Territory Model ID|reference| |18| | |

