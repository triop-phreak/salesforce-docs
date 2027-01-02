---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54bac248700fa7e43373af730333523625399e988fc1029405bb1931c7490ff4
title: HierCondHlthRskAdjFctr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-hiercondhlthrskadjfctr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-hiercondhlthrskadjfctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88cf1c91a33b8315b11f78819da93e50ad03a99428148c8cc9490ef4d8fdcc94
products:
  - Salesforce Platform
---

# HierCondHlthRskAdjFctr

Stores the risk adjustment factor for patients and members based on the set of Hierarchical Condition Category (HCC) codes that apply to them and the status of their benefits eligibility. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HierCondHlthRskAdjFctr in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CmnyFullBnftDualDisabled`|Community Full-Benefit-Dual Disabled|double| | |18|0|
|`CmnyPartialBenefitDualAged`|Community Partial-Benefit-Dual Aged|double| | |18|0|
|`CmnyPartialBnftDualDsbl`|Community Partial-Benefit-Dual Disabled|double| | |18|0|
|`Community`|Community|double| | |18|0|
|`CommunityFullBnftDualAged`|Community Full-Benefit-Dual Aged|double| | |18|0|
|`CommunityNonDualAged`|Community Non-Dual Aged|double| | |18|0|
|`CommunityNonDualDisabled`|Community Non-Dual Disabled|double| | |18|0|
|`Condition`|Condition|string| |40| | |
|`ConditionCategory`|Condition Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HierCondCategoryCodeId`|Code Set ID|reference| |18| | |
|`Id`|Hierarchical Condition Health Risk Adjustment Factor ID|id| |18| | |
|`Institutional`|Institutional|double| | |18|0|
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OverriddenCodes`|Overridden Codes|textarea| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PublishedYear`|Published Year|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## HierCondHlthRskAdjFctrFeed

Feed tracking for HierCondHlthRskAdjFctr.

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

## HierCondHlthRskAdjFctrHistory

History for tracked fields of HierCondHlthRskAdjFctr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HierCondHlthRskAdjFctrId`|Hierarchical Condition Health Risk Adjustment Factor ID|reference| |18| | |
|`Id`|Hierarchical Condition Health Risk Adjustment Factor History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## HierCondHlthRskAdjFctrShare

Sharing for HierCondHlthRskAdjFctr.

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

