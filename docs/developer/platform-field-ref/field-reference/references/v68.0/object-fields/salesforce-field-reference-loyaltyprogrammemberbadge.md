---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5cfc04778c9ad3e4619f4519e04442dd253db52ddb1e111c238f8af818cca93
title: LoyaltyProgramMemberBadge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogrammemberbadge.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogrammemberbadge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b17fb445333854eaae39d508188ca80f9108bd383a74c1839954669ed7cc8066
products:
  - Salesforce Platform
---

# LoyaltyProgramMemberBadge

Represents a badge that’s assigned to a loyalty program member. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramMemberBadge in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Loyalty Program Member Badge ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramBadgeId`|Loyalty Program Badge ID|reference| |18| | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Number|string| |255| | |
|`Reason`|Reason|string| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyProgramMemberBadgeHistory

History for tracked fields of LoyaltyProgramMemberBadge.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Member Badge History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyProgramMemberBadgeId`|Loyalty Program Member Badge ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

