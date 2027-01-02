---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb862317b6a1be1f78a48653cff440626f6a7e160b4f4532477605f9ad940e89
title: LoyaltyTierMshpFeeOption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltytiermshpfeeoption.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltytiermshpfeeoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b277fc8ab7b23a966ff15855d4c4c8cad9e4b9e897672f0ad8bb83c456f818ec
products:
  - Salesforce Platform
---

# LoyaltyTierMshpFeeOption

Represents the options by which members can pay for tier or club memberships. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyTierMshpFeeOption in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveEndDateTime`|Effective End Date Time|datetime| | | | |
|`EffectiveStartDateTime`|Effective Start Date Time|datetime| | | | |
|`FeeType`|Fee Type|picklist| |40| | |
|`Id`|Loyalty Tier Membership Fee Option ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`LoyaltyTierId`|Loyalty Tier ID|reference| |18| | |
|`MembershipDurationType`|Membership Duration Type|picklist| |40| | |
|`MembershipFee`|Membership Fee|currency| | |18|0|
|`Name`|Name|string| |255| | |
|`Points`|Point|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyTierMshpFeeOptionHistory

History for tracked fields of LoyaltyTierMshpFeeOption.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Tier Membership Fee Option History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyTierMshpFeeOptionId`|Loyalty Tier Membership Fee Option ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

