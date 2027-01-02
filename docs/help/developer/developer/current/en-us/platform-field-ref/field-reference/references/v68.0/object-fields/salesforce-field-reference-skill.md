---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce6c3f22fb8e1dd767e5df8d21a4151513b23fa611c403627e551cf706db21ef
title: Skill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-skill.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-skill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 622ce5a5f3e40be68f2d3b50c7ffeac72a07140da9310e23a85ef1a0d9c15778
products:
  - Salesforce Platform
---

# Skill

Represents a category or group of Chat users or service resources in Field Service or Workforce Engagement. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Skill](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_skill.htm) in the *Automotive Cloud Developer Guide*, *Field Service Developer Guide*, *Object Reference for the Salesforce Platform*, and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Skill ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TypeId`|Skill Type ID|reference| |18| | |

