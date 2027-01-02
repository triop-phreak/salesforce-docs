---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e1c5586c6c3ab4d345e119b867e986f77d171231d7ead4d3027ad7e3692fed6
title: LoyaltyPgmMbrLinkedPtnr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmmbrlinkedptnr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmmbrlinkedptnr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 564da6d5fd08c4e0f219ffa3536ea6fa679fcd206816fdb4c99ebec7a7482c4d
products:
  - Salesforce Platform
---

# LoyaltyPgmMbrLinkedPtnr

Represents the association between a loyalty program member and their membership with a partner. It acts as an association that facilitates points accrual and data exchange in a joint loyalty program. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmMbrLinkedPtnr in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comments`|Comments|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExternalIdentifier`|External Identifier|string| |40| | |
|`Id`|Loyalty Program Member Linked Partner ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LinkDate`|Link Date|datetime| | | | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`LoyaltyProgramPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`Name`|Link Number|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnlinkDate`|Unlink Date|datetime| | | | |
|`UnlinkReasonType`|Unlink Reason Type|picklist| |40| | |

## LoyaltyPgmMbrLinkedPtnrHistory

History for tracked fields of LoyaltyPgmMbrLinkedPtnr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Member Linked Partner History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPgmMbrLinkedPtnrId`|Loyalty Program Member Linked Partner ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

