---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0451deeedeabd02940651b78d952d113dc5fd0d05102d02ebe374ebdf3c1c056
title: WorkTypeStepLdTimeOvride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-worktypestepldtimeovride.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-worktypestepldtimeovride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e4153821da07bd7cbb730c6b1c6121ec2b34562f29ea370eb25b95d6f4993f5
products:
  - Salesforce Platform
---

# WorkTypeStepLdTimeOvride

Represents the lead time that's used to override the default lead time required for the work procedure, work type, or work type step that's performed at a service territory in a country. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see WorkTypeStepLdTimeOvride in the *Life Sciences Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CountryId`|Geo Country ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Work Type Step Lead Time Override ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadTime`|Lead Time|int|9| | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`RelatedWorkTypeServiceTerritoryId`|Related Work Type Service Territory ID|reference| |18| | |
|`ServiceTerritoryId`|Work Procedure Service Territory ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WorkProcedureId`|Work Procedure ID|reference| |18| | |
|`WorkTypeId`|Work Type ID|reference| |18| | |
|`WorkTypeServiceTerritoryId`|Work Type Service Territory ID|reference| |18| | |
|`WorkTypeStepId`|Work Type Step ID|reference| |18| | |

## WorkTypeStepLdTimeOvrideFeed

Feed tracking for WorkTypeStepLdTimeOvride.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## WorkTypeStepLdTimeOvrideHistory

History for tracked fields of WorkTypeStepLdTimeOvride.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Work Type Step Lead Time Override History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WorkTypeStepLdTimeOvrideId`|Work Type Step Lead Time Override ID|reference| |18| | |

## WorkTypeStepLdTimeOvrideShare

Sharing for WorkTypeStepLdTimeOvride.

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

