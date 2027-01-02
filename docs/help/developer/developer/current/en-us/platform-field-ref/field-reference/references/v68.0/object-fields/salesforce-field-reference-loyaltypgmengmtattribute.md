---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90c4c11d87c2aa7a24ca5a9d691be8c92d59581a87a07803435b423e26e8f278
title: LoyaltyPgmEngmtAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmengmtattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmengmtattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: badf9d329fb3f2e762d8cd998ab8890501db8ae024b3bc402c434fee92e8bf38
products:
  - Salesforce Platform
---

# LoyaltyPgmEngmtAttribute

Represents information about an engagement attribute for a loyalty program. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmEngmtAttribute in the *Loyalty Management Developer Guide* and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefaultValue`|Default Value|string| |255| | |
|`Description`|Description|textarea| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Loyalty Program Engagement Attribute ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`MaximumResetCountPerPeriod`|Maximum Reset Count Per Period|int|9| | | |
|`Name`|Name|string| |255| | |
|`ResetValueOn`|Reset Value On|string| |255| | |
|`ShouldOverwriteAttrCurrVal`|Overwrite Attribute Current Value|boolean| | | | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetValue`|Target Value|string| |255| | |
|`ValueResetFrequency`|Value Reset Frequency|picklist| |255| | |

## LoyaltyPgmEngmtAttributeHistory

History for tracked fields of LoyaltyPgmEngmtAttribute.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Engagement Attribute History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmEngmtAttributeId`|Loyalty Program Engagement Attribute ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

