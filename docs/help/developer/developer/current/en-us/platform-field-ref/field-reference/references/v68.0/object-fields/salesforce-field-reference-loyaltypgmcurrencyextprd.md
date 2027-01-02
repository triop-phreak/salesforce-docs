---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c774d4d2043fc637b5f5481adc9b499b8e5666e9d61900da15e301e03a11fd5
title: LoyaltyPgmCurrencyExtPrd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmcurrencyextprd.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmcurrencyextprd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff332e5ce7e750fe0dd41d3ac6eee1cf4ca92015d929639509517b1b054c236f
products:
  - Salesforce Platform
---

# LoyaltyPgmCurrencyExtPrd

Represents an additional timeframe beyond the standard expiration date for redeeming or reinstating points. It enables tier-based flexibility, allowing certain members more time to utilize their points before they are forfeited. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmCurrencyExtPrd in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExtensionDuration`|Extension Duration|int|9| | | |
|`ExtensionDurationUnit`|Extension Duration Unit|picklist| |255| | |
|`ExtensionType`|Extension Type|picklist| |255| | |
|`Id`|Loyalty Program Currency Extension Period ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExpiryExempt`|Exempt Expiry|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`LoyaltyTierId`|Loyalty Tier ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetAudienceReferenceId`|Target Audience Reference ID|reference| |18| | |

## LoyaltyPgmCurrencyExtPrdHistory

History for tracked fields of LoyaltyPgmCurrencyExtPrd.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Currency Extension Period History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmCurrencyExtPrdId`|Loyalty Program Currency Extension Period ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

