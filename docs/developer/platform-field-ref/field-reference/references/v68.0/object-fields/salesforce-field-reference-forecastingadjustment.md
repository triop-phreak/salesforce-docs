---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d8298276839049161df31e337efac840cab755885a05e50a7f58d9764b0c216
title: ForecastingAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e20c53e837a244a989cb03785e9161d4f37cc5c72d2b46b72005b79122ace66f
products:
  - Salesforce Platform
---

# ForecastingAdjustment

This object represents an individual forecast manager’s adjustment for a subordinate’s or child territory’s forecast via a ForecastingItem. Available in API versions 26.0 and later. This object is different from the ForecastingOwnerAdjustment object, which represents forecast users’ adjustments of their *own* forecasts, including territory forecasts they own.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingadjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedAmount`|Adjusted Amount|currency| | |18|0|
|`AdjustedQuantity`|Adjusted Quantity|double| | |12|2|
|`AdjustmentNote`|Adjustment Note|textarea| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ForecastCategoryName`|Forecast Category|picklist| |255| | |
|`ForecastingGroupItemId`|Forecasting Group Item ID|reference| |18| | |
|`ForecastingItemCategory`|Forecasting Item Category|picklist| |255| | |
|`ForecastingItemId`|Forecasting Item ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|ForecastingAdjustment ID|id| |18| | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`ProductFamily`|Product Family|picklist| |255| | |
|`StartDate`|Period Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

