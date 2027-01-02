---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4419cec624b8087ed721041c47c0a1e415cf93404d68b3a187536ec48896e367
title: BenefitType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefittype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefittype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9b29eb3f0b221a356153848aec18daf26dfd925e68a2b215f54ee48b27a0b77
products:
  - Salesforce Platform
---

# BenefitType

Represents information about the type of benefits that can be applied to an individual or a group.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BenefitType in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Education Cloud Developer Guide*, *Loyalty Management Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |80| | |
|`Id`|Benefit Type ID|id| |18| | |
|`ImageSource`|Image|string| |1000| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`Name`|Benefit Type Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessType`|Process Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UnitofMeasureId`|Unit of Measure ID|reference| |18| | |

## BenefitTypeShare

Sharing for BenefitType.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

