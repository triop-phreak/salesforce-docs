---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6aa823f35c8cabf87a6a387460630a86bd28689f6c81cab11ab9861b8ac11d86
title: PromTmplExtdRewardDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promtmplextdrewarddef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promtmplextdrewarddef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ee0030333be7033898d545960bc1b180a13e815e59afbd471df69fcb51e811e
products:
  - Salesforce Platform
---

# PromTmplExtdRewardDef

Represents a junction between promotion template and extended reward definition. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PromTmplExtdRewardDef in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AudienceType`|Audience Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExtendedRewardDefinitionId`|Extended Reward Definition ID|reference| |18| | |
|`Id`|Promotion Template Extended Reward ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PromotionTemplateId`|Promotion Template ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PromTmplExtdRewardDefHistory

History for tracked fields of PromTmplExtdRewardDef.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Promotion Template Extended Reward Definition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PromTmplExtdRewardDefId`|Promotion Template Extended Reward ID|reference| |18| | |

