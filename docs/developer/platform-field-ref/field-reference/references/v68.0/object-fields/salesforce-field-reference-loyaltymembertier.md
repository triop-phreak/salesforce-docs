---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 027e08d05aacb96638c715f97313b01d68097e31d5872007f57952ec6c431e1e
title: LoyaltyMemberTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltymembertier.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltymembertier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b9990f5b09287568de67d571a60077292c2c3bedcad3fd6573c1bfa1d3fa992
products:
  - Salesforce Platform
---

# LoyaltyMemberTier

Represents information about the current tier of the member across tier groups. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyMemberTier in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AreBenefitsAssigned`|Are Benefits Assigned|boolean| | | | |
|`ChangeReasonType`|Change Reason Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveDate`|Effective Date|date| | | | |
|`Id`|Loyalty Member Tier ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyMemberId`|Loyalty Program Member ID|reference| |18| | |
|`LoyaltyTierGroupId`|Loyalty Tier Group ID|reference| |18| | |
|`LoyaltyTierId`|Loyalty Tier ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ReasonForChange`|Reason for Change|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TierExpirationDate`|Tier Expiration Date|date| | | | |

## LoyaltyMemberTierHistory

History for tracked fields of LoyaltyMemberTier.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Member Tier History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyMemberTierId`|Loyalty Member Tier ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

