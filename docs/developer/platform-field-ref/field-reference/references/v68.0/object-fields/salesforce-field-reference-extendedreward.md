---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4e357c82818aea2c2d4258ba13914d7be3f74da2f80e288398b1a60b65cd531
title: ExtendedReward
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-extendedreward.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-extendedreward.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8ce6591db3068df97b5bee979a21b1680c38f7c0aaa998051d68e27cdc68653
products:
  - Salesforce Platform
---

# ExtendedReward

Represents the instance of an extended reward that's issued to a customer, a partner, or a member. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ExtendedReward in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AdditionalNotes`|Additional Notes|string| |1000| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveDateTime`|Effective Date Time|datetime| | | | |
|`ExpirationDateTime`|Expiration Date Time|datetime| | | | |
|`ExtendedRewardDefinitionId`|Extended Reward Definition ID|reference| |18| | |
|`Id`|Extended Reward ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`ReferralId`|Referral ID|reference| |18| | |
|`RewardNumber`|Reward Number|string| |255| | |
|`RewardRecipientId`|Reward Recipient ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionJournalId`|Transaction Journal ID|reference| |18| | |
|`Value`|Value|currency| | |18|2|

## ExtendedRewardHistory

History for tracked fields of ExtendedReward.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`ExtendedRewardId`|Extended Reward ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Extended Reward History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ExtendedRewardShare

Sharing for ExtendedReward.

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

