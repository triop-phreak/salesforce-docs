---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b707eabf18ff3ebfa73dfef8a75aade47438e691333a08a6eee16511b7ab0cdf
title: LoyaltyPgmEngmtAttrProm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmengmtattrprom.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmengmtattrprom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3798afd8b3f36d669e12534364df39abc1f7e2fbc0e83d289e8b7dbc05d19b05
products:
  - Salesforce Platform
---

# LoyaltyPgmEngmtAttrProm

Represents a junction between Loyalty Program Engagement Attribute and Promotion. Associate an engagement attribute with a promotion if you want to track the engagement attribute during the promotion period. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmEngmtAttrProm in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Loyalty Program Engagement Attribute Promotion ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramEngmtAttrId`|Loyalty Program Engagement Attribute ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyPgmEngmtAttrPromHistory

History for tracked fields of LoyaltyPgmEngmtAttrProm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Engagement Attribute Promotion History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmEngmtAttrPromId`|Loyalty Program Engagement Attribute Promotion ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

