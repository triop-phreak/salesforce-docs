---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f49a59a38dfe18ede7e5d8d275dafb91a9d02476772e23cf10236994488b2a4
title: ForecastingCustomCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingcustomcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingcustomcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c12014818c042bb24089b4de8cb4456491e3a866b11f650270847623ace042f1
products:
  - Salesforce Platform
---

# ForecastingCustomCategory

Represents a custom forecasting category used for forecast rollups. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingCustomCategory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingcustomcategory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanHaveQuotas`|Can Have Quotas|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Forecasting Custom Category Description|textarea| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`DisplayPosition`|Display Position|int|9| | | |
|`ForecastingSourceDefinitionId`|Forecasting Source Definition ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Custom Category ID|id| |18| | |
|`IsAdjustable`|Is Adjustable|boolean| | | | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHidden`|Is Hidden|boolean| | | | |
|`IsOwnerAdjustable`|Is Owner Adjustable|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Custom Category column header label displayed in forecasting grid UI|string| |80| | |
|`MeasureFieldOverride`|Custom Field Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasure`|Unit Of Measure|string| |40| | |

