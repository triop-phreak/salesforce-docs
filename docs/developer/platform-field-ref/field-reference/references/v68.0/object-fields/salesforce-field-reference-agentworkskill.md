---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e8a8ee9902a043f37c5bfdb2763047d8e4ecc0fd304fdf11dec5198449e1af4
title: AgentWorkSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-agentworkskill.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-agentworkskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3184f428ae13d55273875f155c21bd18b1a8af00ff083cc164bb2ee9ad598e62
products:
  - Salesforce Platform
---

# AgentWorkSkill

Represents a skill used to route a work assignment to an agent. AgentWorkSkill is used for reporting and represents the result of a routing decision. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AgentWorkSkill](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_agentworkskill.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AgentWorkId`|Agent Work ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Agent Work Skill ID|id| |18| | |
|`IsAdditionalSkill`|Is Additional Skill|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SkillId`|Skill ID|reference| |18| | |
|`SkillLevel`|SkillLevel|double| | |4|2|
|`SkillPriority`|Skill Priority|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WasDropped`|Was Dropped|boolean| | | | |

