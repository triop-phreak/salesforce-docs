---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25170596cebc27ac10dcf02d38c5fcbc57fd93db0331537b88f7d868e1c88822
title: SchedulingObjective
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-schedulingobjective.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-schedulingobjective.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44ab8cd6866ec170542c06acf159c1e08d2b08689de21a70ac040f1e5b9b8876
products:
  - Salesforce Platform
---

# SchedulingObjective

Represents business goals that the scheduling tools consider. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SchedulingObjective](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_schedulingobjective.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |500| | |
|`DeveloperName`|Developer Name|string| |100| | |
|`Id`|Scheduling Objective ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |100| | |
|`SchedulingCategory`|Objective Category|picklist| |255| | |
|`SchedulingObjectiveType`|Objective Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

