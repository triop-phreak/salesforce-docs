---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 800c99ebfe94f889908a45022179b78d69bfa49cdbb5f64b8312eeee8d931776
title: LoyaltyPgmPartnerPromotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmpartnerpromotion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmpartnerpromotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13cdaafddc3c893ac0435c66ed72680f6a2d3b53ae90ce0c9279a6a87b034f14
products:
  - Salesforce Platform
---

# LoyaltyPgmPartnerPromotion

Represents a junction between the Promotion and Loyalty Program Partner objects. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmPartnerPromotion in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContributionPercentage`|Contribution Percentage|percent| | |3|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Loyalty Program Partner Promotion ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`Name`|Name|string| |40| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyPgmPartnerPromotionHistory

History for tracked fields of LoyaltyPgmPartnerPromotion.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Partner Promotion History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmPartnerPromotionId`|Loyalty Program Partner Promotion ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

