---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03e7c287a2702da3e3542fdb570ed693b6e66c50eb97e6d12ea04b72a8deba24
title: GenAiPlannerFunctionDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-genaiplannerfunctiondef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-genaiplannerfunctiondef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb5a53f2a3311e9da49d789cb2748140a765c40239d02916246380cd0342e131
products:
  - Salesforce Platform
---

# GenAiPlannerFunctionDef

Represents a relationship between the agent planner service and agent actions. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [GenAiPlannerFunctionDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_genaiplannerfunctiondef.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Generative AI Planner Function Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PlannerId`|Generative AI Planner Definition ID|reference| |18| | |
|`Plugin`|Generative AI Plugin Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

