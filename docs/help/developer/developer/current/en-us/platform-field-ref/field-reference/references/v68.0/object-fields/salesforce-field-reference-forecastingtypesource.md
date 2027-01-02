---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 199dcce7122e78fbcec0d71a35665567ebcba469568b499c80b96916c88e046e
title: ForecastingTypeSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingtypesource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingtypesource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19cba2e473ffd8833adac7d5cfc411cc941c36c67e1675d2fe0080c076f50fc2
products:
  - Salesforce Platform
---

# ForecastingTypeSource

Maps a forecasting source definition to a forecast type. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingTypeSource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingtypesource.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ForecastingSourceDefinitionId`|Forecasting Source Definition ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Type Source ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`ParentSourceDefinitionId`|Forecasting Source Definition ID|reference| |18| | |
|`RelationField`|Custom Field Definition ID|picklist| |255| | |
|`SourceGroup`|Source Group|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

