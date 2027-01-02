---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7157de0458f757be27bdb7c0b880f00f32bf073f692f46c07b65abf527ccfca
title: ImpactStrategyHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-impactstrategyhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-impactstrategyhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcdf281e875599846c1bcf9147128da565ae342f1b9c588f5cdbd82badbbae85
products:
  - Salesforce Platform
---

# ImpactStrategyHistory

History for tracked fields of ImpactStrategy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Impact Strategy History ID|id| |18| | |
|`ImpactStrategyId`|Impact Strategy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

