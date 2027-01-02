---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4662d5cb5410ab4e765f6b0d240ff524d69f5ec9e1998d4955126ec494d0519f
title: LoyaltyPgmMbrAttributeVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmmbrattributeval.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmmbrattributeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bf571598e6db08f819380a4385e7d96c553f3d2beb1bf25b278cb7d9a9ef080
products:
  - Salesforce Platform
---

# LoyaltyPgmMbrAttributeVal

Represents information about the value reached by a loyalty program member for an engagement attribute. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmMbrAttributeVal in the *Loyalty Management Developer Guide* and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CumulativeValue`|Cumulative Value|double| | |18|2|
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrentValue`|Current Value|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Loyalty Program Member Attribute Value ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastResetDate`|Last Reset Date|date| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyPgmEngmtAttributeId`|Loyalty Program Engagement Attribute ID|reference| |18| | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ResetCount`|Reset Count|int|9| | | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyPgmMbrAttributeValHistory

History for tracked fields of LoyaltyPgmMbrAttributeVal.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Member Attribute Value History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmMbrAttributeValId`|Loyalty Program Member Attribute Value ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

