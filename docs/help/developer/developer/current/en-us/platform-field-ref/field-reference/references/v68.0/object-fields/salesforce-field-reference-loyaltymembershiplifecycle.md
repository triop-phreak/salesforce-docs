---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f17c0d7661f7cd88b14284acd661bbb8a96399ba7bffa8cf35c434654ab433fc
title: LoyaltyMembershipLifecycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltymembershiplifecycle.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltymembershiplifecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ad5506ef04cdfd4783bb12d5f141880cb21a81cd16caf6744db8f32f43c8a9f
products:
  - Salesforce Platform
---

# LoyaltyMembershipLifecycle

Represents information about a member's lifecycle in the loyalty program. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyMembershipLifecycle in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comment`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveEndDate`|Effective End Date|date| | | | |
|`EffectiveStartDate`|Effective Start Date|date| | | | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Loyalty Membership Lifecycle ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`MembershipStatus`|Membership Status|picklist| |40| | |
|`MembershipType`|Membership Type|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OrderItemId`|Order Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyMembershipLifecycleHistory

History for tracked fields of LoyaltyMembershipLifecycle.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Membership Lifecycle History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyMembershipLifecycleId`|Loyalty Membership Lifecycle ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

