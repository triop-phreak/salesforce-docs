---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5858711d1d53cb60d28c203192df5c8a9964fe4c230d437d693cb729ee3186c6
title: ConvIntelligenceSignalSubRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-convintelligencesignalsubrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-convintelligencesignalsubrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a5048a5f02d267019533fb931b9c93f79d061f30c98f4aa3cb51025196e6c73
products:
  - Salesforce Platform
---

# ConvIntelligenceSignalSubRule

Represents a condition (subrule) within a conversation intelligence signal rule. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConvIntelligenceSignalSubRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_convintelligencesignalsubrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConvIntelligenceSignalRuleId`|Conversation Intelligence Signal Rule ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Conversation Intelligence Signal Sub-Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OperandValue`|Operand Value|string| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`Order`|Order|int|2| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Conversation Intelligence Signal Source Type|picklist| |255| | |

