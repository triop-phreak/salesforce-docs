---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46e9f427cbc8d3fc22ee10d503802869d065e7f0edeaf93d98bb1e3b84ae05d8
title: SchedulingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-schedulingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-schedulingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a59ff07180caef5fe32c52441d9d4a9b63fdde4a0a91fe8a099033848208a77
products:
  - Salesforce Platform
---

# SchedulingRule

Represents scheduling rules that are hard constraints in the scheduling logic engine. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SchedulingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_schedulingrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |500| | |
|`DeveloperName`|Developer Name|string| |100| | |
|`Id`|Scheduling Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |100| | |
|`SchedulingCategory`|Rule Category|picklist| |255| | |
|`SchedulingRuleType`|Rule Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

