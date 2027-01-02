---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5ae7569bfefe777122e5a2619c43c88a284755220acb535fb304a7bde6c2afa
title: LoyaltyProgramCurrency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogramcurrency.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogramcurrency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0ba24d89b378a66587e49ad798a80c752247d6491ddee3b032c54429e6228b9
products:
  - Salesforce Platform
---

# LoyaltyProgramCurrency

Represents qualifying and non-qualifying currencies associated with the program. Qualifying currency represents the engagement of a member with the program and it’s associated with a tier group. Non-qualifying currency represent the points that the member earns for redemption. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramCurrency in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CostperUnit`|Cost per Unit|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrencyType`|Currency Type|picklist| |255| | |
|`ExpiryModel`|Expiration Model|picklist| |255| | |
|`ExpiryPeriodFrequency`|Expiration Interval|int|9| | | |
|`ExpiryPeriodUnit`|Expiration Interval Unit|picklist| |255| | |
|`ExtendExpiration`|Extend Expiration|picklist| |255| | |
|`HasEscrow`|Has Escrow|boolean| | | | |
|`Id`|Currency ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`LoyaltyTierGroupId`|Loyalty Tier Group ID|reference| |18| | |
|`Name`|Currency Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

