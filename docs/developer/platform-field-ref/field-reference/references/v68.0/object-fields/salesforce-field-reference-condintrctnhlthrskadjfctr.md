---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4da02a99178e4d71f9cea57f59ca518ef475a3c9cda74781bd60a83810a9f8ae
title: CondIntrctnHlthRskAdjFctr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-condintrctnhlthrskadjfctr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-condintrctnhlthrskadjfctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efbdcd15f1e2f0663abb6a9371f3aa430d98c8a7220b85947ecc7ce5945aef3e
products:
  - Salesforce Platform
---

# CondIntrctnHlthRskAdjFctr

Stores the risk adjustment factor for patients and members based on the set of interacting conditions they are diagnosed with and the status of their benefits eligibility. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CondIntrctnHlthRskAdjFctr in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CmnyFullBnftDualDisabled`|Community Full-Benefit-Dual Disabled|double| | |10|4|
|`CmnyPartialBenefitDualAged`|Community Partial-Benefit-Dual Aged|double| | |10|4|
|`CmnyPartialBnftDualDsbl`|Community Partial-Benefit-Dual Disabled|double| | |10|4|
|`Community`|Community|double| | |10|4|
|`CommunityFullBnftDualAged`|Community Full-Benefit-Dual Aged|double| | |10|4|
|`CommunityNonDualAged`|Community Non-Dual Aged|double| | |10|4|
|`CommunityNonDualDisabled`|Community Non-Dual Disabled|double| | |10|4|
|`ConditionCodeList`|Condition Code List|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Condition Interaction Health Risk Adjustment Factor ID|id| |18| | |
|`Institutional`|Institutional|double| | |10|4|
|`InteractingCondCodeList`|Interacting Condition Code List|string| |40| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDisabled`|Disabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PublishedYear`|Published Year|int|8| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CondIntrctnHlthRskAdjFctrFeed

Feed tracking for CondIntrctnHlthRskAdjFctr.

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

## CondIntrctnHlthRskAdjFctrHistory

History for tracked fields of CondIntrctnHlthRskAdjFctr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CondIntrctnHlthRskAdjFctrId`|Condition Interaction Health Risk Adjustment Factor ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Condition Interaction Health Risk Adjustment Factor History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CondIntrctnHlthRskAdjFctrShare

Sharing for CondIntrctnHlthRskAdjFctr.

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

