---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 639060da296ef6891ecde7e065fbfaacd0132b91ee3a4a1cc1535954e8966d36
title: ForecastingColumnDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingcolumndefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingcolumndefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd36abca6e6ea66eb00b1756d24d03d6c890f02f8e722ea3b92b7dc6cff48a0f
products:
  - Salesforce Platform
---

# ForecastingColumnDefinition

Represents a custom calculated column or a custom reference data column in a forecast type. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingColumnDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingcolumndefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Formula`|Formula for calculated column|string| |255| | |
|`Id`|Forecasting Column Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Calculated column header label displayed in forecasting grid UI|string| |80| | |
|`ReferenceField`|Custom Field Definition ID|picklist| |255| | |
|`ResultField`|Field containing the value of the formula result|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

