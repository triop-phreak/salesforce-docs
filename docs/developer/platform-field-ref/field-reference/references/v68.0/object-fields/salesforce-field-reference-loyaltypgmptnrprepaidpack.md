---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 986700dc96f0a2498d9a839b16db0fa5311bd3a6f86bb346ebaf3c4e00605a48
title: LoyaltyPgmPtnrPrepaidPack
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmptnrprepaidpack.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmptnrprepaidpack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e45c3525305b4adf713c929cbef0e17b16c2de6d3d3b86870a445a41c631f16e
products:
  - Salesforce Platform
---

# LoyaltyPgmPtnrPrepaidPack

Represents information about a prepaid set of points purchased by a loyalty program partner. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmPtnrPrepaidPack in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Loyalty Program Partner Prepaid Pack ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OrderId`|Order ID|reference| |18| | |
|`PurchaseDate`|Purchase Date|date| | | | |
|`PurchasedPoints`|Purchased Points|double| | |18|2|
|`RemainingPoints`|Remaining Points|double| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyPgmPtnrPrepaidPackHistory

History for tracked fields of LoyaltyPgmPtnrPrepaidPack.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Partner Prepaid Pack History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmPtnrPrepaidPackId`|Loyalty Program Partner Prepaid Pack ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

