---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18b1fd9b42e241f11fad1100fa66beae3d14bb26795021bdfa865996b99c1356
title: ObjectTerritory2AssignmentRuleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectterritory2assignmentruleitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectterritory2assignmentruleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8a1485c3c62019786835c1aecff01a92816460c30b26eda4914b9687f54f0cd
products:
  - Salesforce Platform
---

# ObjectTerritory2AssignmentRuleItem

A single row of selection criteria for an ObjectTerritory2AssignmentRule object. ObjectTerritory2AssignmentRuleItem can only be created or deleted if the BooleanFilter field on its corresponding ObjectTerritory2AssignmentRule object is a null value. Available if Sales Territories has been enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ObjectTerritory2AssignmentRuleItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectterritory2assignmentruleitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Field`|Field Name|picklist| |255| | |
|`Id`|Object Territory Assignment Rule Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Operation`|Operation|picklist| |255| | |
|`RuleId`|Object Territory Assignment Rule ID|reference| |18| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|string| |1000| | |

