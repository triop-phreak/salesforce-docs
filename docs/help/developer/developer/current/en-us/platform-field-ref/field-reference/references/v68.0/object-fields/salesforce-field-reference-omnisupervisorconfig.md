---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77f4ba7c4d6eb37f5dfbc5636f682565772ce8efa51f564ecbe52368e482e7d6
title: OmniSupervisorConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnisupervisorconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnisupervisorconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 447c4fd371542a0ae7d09dca4792c8ea34e7bc08628f0bef83effad3d6147f80
products:
  - Salesforce Platform
---

# OmniSupervisorConfig

Represents the Command Center for Service configuration for an assigned group of supervisors. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OmniSupervisorConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_omnisupervisorconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Omni Supervisor Configuration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTimelineHidden`|Is Timeline Hidden|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Omni Supervisor Configuration Name|string| |80| | |
|`SkillVisibility`|Skill Visibility Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

