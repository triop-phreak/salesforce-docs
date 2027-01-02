---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d831bc72427db0e902e63e22162e038707c11525dcc3cee7b52f673cba2b90d3
title: AdvAcctForecastMeasureDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-advacctforecastmeasuredef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-advacctforecastmeasuredef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04e3e185b530dd0ff1e2df6dadf461a5b54ab6cd215d52c640f0eaf56069d178
products:
  - Salesforce Platform
---

# AdvAcctForecastMeasureDef

Represents information about the measures to be displayed in the advanced account forecasts grid for the forecast set.

For more information, see AdvAcctForecastMeasureDef in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdvAccountForecastSetId`|Advanced Account Forecast Set ID|reference| |18| | |
|`AdvAcctForecastMeasureDefName`|Name|string| |80| | |
|`AggregationType`|Aggregation Type|picklist| |255| | |
|`ComputationMethod`|Computation Method|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ForecastDataMeasureName`|Forecast Data Measure Name|string| |80| | |
|`ForecastMeasureName`|Forecast Measure Name|string| |80| | |
|`ForecastMeasureType`|Forecast Measure Type|picklist| |255| | |
|`Id`|Advanced Account Forecast Measure Definition ID|id| |18| | |
|`IsAdjustmentTracked`|Track Adjustments|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

