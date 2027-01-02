---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 853e20f38c8e81ddf5421c361cb913050ce9c4b8a5deaf0bbc77dabe1db58fa8
title: ActionPlanTemplateItemValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionplantemplateitemvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionplantemplateitemvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75f2edf51ef43a34bf415150ee4e84fe6ccc1a1b05cb95ec0e000e4bd1910d75
products:
  - Salesforce Platform
---

# ActionPlanTemplateItemValue

Represents the value associated with an action plan template item. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionPlanTemplateItemValue](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplateitemvalue.htm) in the *Agentforce Life Sciences Developer Guide*, *Object Reference for the Salesforce Platform*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanTemplateItemId`|Action Plan Template Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Action Plan Template Item Value ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemEntityFieldName`|Field Name|picklist| |255| | |
|`ItemEntityType`|Item Entity Type|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Item Value Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ValueFormula`|Field Value - Dynamic|string| |255| | |
|`ValueLiteral`|Field Value - Static|textarea| |32000| | |

