---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e6882764362c2cc5652dd7c199e4a509dc5457d1a66463f5d4f5d9b5041ab08
title: LoyaltyTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltytier.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltytier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95a00cee31a555f9ab7cdfea5308493222f45a6509424b276723f74d65879651
products:
  - Salesforce Platform
---

# LoyaltyTier

Represents information about tiers of a loyalty program. A tier group has a set of tiers in a sequential order. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyTier in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Color`|Color|string| |9| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1000| | |
|`Id`|Loyalty Tier ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`LoyaltyTierGroupId`|Loyalty Tier Group ID|reference| |18| | |
|`MaximumEligibleBalance`|Maximum Eligible Balance|double| | |18|2|
|`MinimumEligibleBalance`|Minimum Eligible Balance|double| | |18|2|
|`Name`|Tier Name|string| |255| | |
|`SequenceNumber`|Sequence Number|int|4| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyTierHistory

History for tracked fields of LoyaltyTier.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Tier History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyTierId`|Loyalty Tier ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

