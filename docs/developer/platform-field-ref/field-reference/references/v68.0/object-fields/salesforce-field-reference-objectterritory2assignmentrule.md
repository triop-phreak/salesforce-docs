---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31a5363cbd080ad87c0fb6ca545e6d739ead80fff15a711a279aabf5ea39ffd3
title: ObjectTerritory2AssignmentRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectterritory2assignmentrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectterritory2assignmentrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d34a81341abd38ff4dadb38ce29a2ce82ab33f46233853cf95d4cf39235ff594
products:
  - Salesforce Platform
---

# ObjectTerritory2AssignmentRule

Represents a territory assignment rule that’s associated with an object, such as Account. ObjectTerritory2AssignmentRuleItem can be created or deleted if the BooleanFilter field on its corresponding ObjectTerritory2AssignmentRule is null. Available if Sales Territories has been enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ObjectTerritory2AssignmentRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectterritory2assignmentrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BooleanFilter`|Boolean Filter|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Object Territory Assignment Rule ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Rule Name|string| |80| | |
|`ObjectType`|Object Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2ModelId`|Territory Model ID|reference| |18| | |

