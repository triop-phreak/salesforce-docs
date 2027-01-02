---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09d6f8b6a542a0b6a357a756efe8eca6e71042f98cf38abb2b36e24e460d0e0c
title: ForecastingGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastinggroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastinggroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c71fb7ab6686f55baca95c4a211ad3dc4de9b84173ba2726d8bb784a3731fbd
products:
  - Salesforce Platform
---

# ForecastingGroup

Represents groups used to roll up forecast totals on the forecasts page. For example, group forecasts by industry or sales type. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastinggroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`DisplayPosition`|Display Position|int|9| | | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`GroupField`|Custom Field Definition ID|picklist| |255| | |
|`Id`|Forecasting Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SourceObject`|Custom Object Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

