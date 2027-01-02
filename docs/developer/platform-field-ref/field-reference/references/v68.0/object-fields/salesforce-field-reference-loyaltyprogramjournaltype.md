---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 692c319debfc3dd883d4ecce99d3bef20c596b8ac7627c619bc86973ef57aef6
title: LoyaltyProgramJournalType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogramjournaltype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogramjournaltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcd139ae70d7d1bcf583edad766b22c43493ff6e7d08964922cda974e1e1c110
products:
  - Salesforce Platform
---

# LoyaltyProgramJournalType

Represents an activity that resets points validity for currencies with an activity-based expiration model. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramJournalType in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Loyalty Program Journal Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JournalSubTypeId`|Journal Subtype ID|reference| |18| | |
|`JournalTypeId`|Journal Type ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyProgramJournalTypeHistory

History for tracked fields of LoyaltyProgramJournalType.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Journal Type History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyProgramJournalTypeId`|Loyalty Program Journal Type ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

