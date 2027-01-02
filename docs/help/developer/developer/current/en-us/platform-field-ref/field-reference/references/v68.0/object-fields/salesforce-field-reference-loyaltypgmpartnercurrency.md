---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65c2acdd734d82a33d8006e1d6f9f6c1b9c2dd477e2ddccd7f6b1f87260669ef
title: LoyaltyPgmPartnerCurrency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmpartnercurrency.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmpartnercurrency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6db29eed1a7880b29a86301c182409e8ce03e95b90f0f937a93a1a099053d93d
products:
  - Salesforce Platform
---

# LoyaltyPgmPartnerCurrency

Represents a junction between a loyalty program partner and a loyalty program currency. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmPartnerCurrency in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccrualConversionFactor`|Accrual Conversion Factor|double| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Loyalty Program Partner Currency ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`LoyaltyProgramPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`Name`|Name|string| |40| | |
|`RedemptionConversionFactor`|Redemption Conversion Factor|double| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyPgmPartnerCurrencyHistory

History for tracked fields of LoyaltyPgmPartnerCurrency.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Partner Currency History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmPartnerCurrencyId`|Loyalty Program Partner Currency ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

