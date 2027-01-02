---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af579a587d3626f8f0eb748ced84468e73ebca963f14c6e71c998ba7f6c142ae
title: PgmBasedHlthRskAdjFctr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pgmbasedhlthrskadjfctr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pgmbasedhlthrskadjfctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efb56c0b3299aae3b7c72beb05397155ca4edd0633e65caa384753885e0f66ed
products:
  - Salesforce Platform
---

# PgmBasedHlthRskAdjFctr

Stores the risk adjustment factor for patients and members based on their eligibility for certain benefits programs. For instance, Medicaid in the US. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PgmBasedHlthRskAdjFctr in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CmnyFullBnftDualDisabled`|Community Full-Benefit-Dual Disabled|double| | |10|4|
|`CmnyPartialBenefitDualAged`|Community Partial-Benefit-Dual Aged|double| | |10|4|
|`CmnyPartialBnftDualDsbl`|Community Partial-Benefit-Dual Disabled|double| | |10|4|
|`Community`|Community|double| | |10|4|
|`CommunityFullBnftDualAged`|Community Full-Benefit-Dual Aged|double| | |10|4|
|`CommunityNonDualAged`|Community Non-Dual Aged|double| | |10|4|
|`CommunityNonDualDisabled`|Community Non-Dual Disabled|double| | |10|4|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Gender`|Gender|picklist| |40| | |
|`Id`|Program Based Risk Health Adjustment Factor ID|id| |18| | |
|`Institutional`|Institutional|double| | |10|4|
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDisabled`|Disabled|boolean| | | | |
|`IsOriginallyDisabled`|Originally Disabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProgramType`|Program Type|picklist| |40| | |
|`PublishedYear`|Published Year|int|8| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PgmBasedHlthRskAdjFctrFeed

Feed tracking for PgmBasedHlthRskAdjFctr.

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

## PgmBasedHlthRskAdjFctrHistory

History for tracked fields of PgmBasedHlthRskAdjFctr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Based Risk Health Adjustment Factor History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PgmBasedHlthRskAdjFctrId`|Program Based Risk Health Adjustment Factor ID|reference| |18| | |

## PgmBasedHlthRskAdjFctrShare

Sharing for PgmBasedHlthRskAdjFctr.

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

