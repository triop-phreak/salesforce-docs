---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: defa7a0cd9dac670ceff08d53f020ea43b784e316f43f16260eb63546f247045
title: ExpressionFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-expressionfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-expressionfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3907211e21cdc1f98bda4e60a0d1e170516c9c90b21e91ee5bada8ef34770b7
products:
  - Salesforce Platform
---

# ExpressionFilterCriteria

Represents a condition in an expression that’s used to control the execution of macro instructions. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ExpressionFilterCriteria](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_expressionfiltercriteria.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpressionFilterId`|Expression Filter ID|reference| |18| | |
|`FilterTarget`|Filter Target|string| |255| | |
|`FilterTargetValue`|Context|string| |255| | |
|`Id`|Expression Filter Criteria ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Expression Filter Criteria Name|string| |255| | |
|`Operation`|Operation|picklist| |255| | |
|`SortOrder`|Sort Order|int|8| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

