---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d997d6b9a95d5e13e523c1af1ceae251a54f8774b262cae5b5c63bc9a59d677
title: MacroInstruction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-macroinstruction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-macroinstruction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 829743433611eec626517084e17c93578b56318309ea4132fe841fb82c44d855
products:
  - Salesforce Platform
---

# MacroInstruction

Represents an instruction in a macro. An instruction can specify the object that the macro interacts with, the context or publisher that the macro works within, the operation or action that the macro performs, and the target of the macro’s actions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MacroInstruction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_macroinstruction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Macro Instruction ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MacroId`|Macro ID|reference| |18| | |
|`Name`|Macro Instruction Name|string| |255| | |
|`Operation`|Operation|picklist| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Target`|Target|picklist| |255| | |
|`Value`|Value|textarea| |4000| | |
|`ValueRecord`|Value Record ID|string| |15| | |

