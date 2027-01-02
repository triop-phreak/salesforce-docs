---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 705823e59f42d4d33ac912ce5bc067dcb1cbc044ef9797c2f89e499c17491173
title: LoyaltyPgmGroupMbrRlnsp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmgroupmbrrlnsp.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmgroupmbrrlnsp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59ddfb74c7bac49230d67a3b4a4f0a0834dd6366be9ecc1c57a0129b06007e52
products:
  - Salesforce Platform
---

# LoyaltyPgmGroupMbrRlnsp

Represents a junction between a Corporate or Individual type loyalty program member who is part of a group and the Group type loyalty program member. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmGroupMbrRlnsp in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CanMemberRedeemFromGroup`|Member can redeem group points|boolean| | | | |
|`ContactId`|Contact ID|reference| |18| | |
|`ContributionCalculationType`|Contribution Calculation Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Loyalty Program Group Account Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramGroupMemberId`|Loyalty Program Member ID|reference| |18| | |
|`MemberName`|Member Name|string| |255| | |
|`MemberPointContributionPercent`|Contribution Percentage|percent| | |3|0|
|`MemberRole`|Member Role|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`RelatedLoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyPgmGroupMbrRlnspHistory

History for tracked fields of LoyaltyPgmGroupMbrRlnsp.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Group Member Relationship History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmGroupMbrRlnspId`|Loyalty Program Group Account Member ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

