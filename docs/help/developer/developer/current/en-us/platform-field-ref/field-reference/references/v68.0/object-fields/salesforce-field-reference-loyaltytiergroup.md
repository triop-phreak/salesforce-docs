---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b9a3b84848da23e2f287b69ee3cb7a2f23cc56b8f0d7c92f946ad0cff3b1a87
title: LoyaltyTierGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltytiergroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltytiergroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17a33fc1db2881fc9a0f7bb41d5744fab4582736ea414171bdbd9b2f4e135ba0
products:
  - Salesforce Platform
---

# LoyaltyTierGroup

Represents information about tier groups of a loyalty program. Tier group categorizes members based on their loyalty points. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyTierGroup in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1000| | |
|`ExtendExpiration`|Extend Expiration|picklist| |255| | |
|`Id`|Loyalty Tier Group ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHiddenToMembers`|Hidden To Members|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`Name`|Tier Group Name|string| |255| | |
|`QpResetDate`|Qualifying Points Reset Date|date| | | | |
|`QpResetFrequency`|Qualifying Points Reset Frequency|int|9| | | |
|`QpResetPeriod`|Qualifying Points Reset Period|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TierAssessmentCurrencyId`|Currency ID|reference| |18| | |
|`TierModel`|Tier Model|picklist| |255| | |
|`TierPeriodQuantity`|Period Quantity|int|9| | | |
|`TierPeriodUnit`|Period Duration Type|picklist| |255| | |

