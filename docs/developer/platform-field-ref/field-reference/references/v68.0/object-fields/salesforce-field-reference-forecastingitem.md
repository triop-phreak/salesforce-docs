---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aea02829227bed1870864e093fd906eb678b276f2803315b81a1add6c4d60e5
title: ForecastingItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6de07ade591132a879bd42f00430b4755013e8976d6f823dab46f0480e3e81d0
products:
  - Salesforce Platform
---

# ForecastingItem

This object is read-only used for individual forecast amounts. Users see amounts based on their perspectives and forecast roles. The amounts users see include one of these values when forecasting in revenue: `AmountWithoutAdjustments`, `AmountWithoutManagerAdjustment`, `ForecastAmount`, `OwnerOnlyAmount`. The amounts users see include one of these values when forecasting in quantity: `QuantityWithoutAdjustments`, `QuantityWithoutManagerAdjustment`, `ForecastQuantity`, `OwnerOnlyQuantity`. Available in API version 26.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AmountWithoutAdjustments`|Amount Without Adjustments|currency| | |18|0|
|`AmountWithoutManagerAdjustment`|Amount Without Manager Adjustment|currency| | |18|0|
|`AmountWithoutOwnerAdjustment`|Amount Without Owner Adjustments|currency| | |18|0|
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ForecastAmount`|Forecast Amount|currency| | |18|0|
|`ForecastCategoryName`|Forecast Category|picklist| |255| | |
|`ForecastQuantity`|Forecast Quantity|double| | |12|2|
|`ForecastingGroupItemId`|Forecasting Group Item ID|reference| |18| | |
|`ForecastingItemCategory`|Forecasting Item Category|picklist| |255| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`HasAdjustment`|Has Adjustment|boolean| | | | |
|`HasOwnerAdjustment`|Has Owner Adjustment|boolean| | | | |
|`Id`|Forecasting Item ID|id| |18| | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`IsUpToDate`|Is up to date|boolean| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`OwnerOnlyAmount`|Owner Only Amount|currency| | |18|0|
|`OwnerOnlyQuantity`|Owner Only Quantity|double| | |12|2|
|`ParentForecastingItemId`|Forecasting Item ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`ProductFamily`|Product Family|picklist| |255| | |
|`QuantityWithoutAdjustments`|Quantity Without Adjustments|double| | |12|2|
|`QuantityWithoutManagerAdjustment`|Quantity Without Manager Adjustment|double| | |12|2|
|`QuantityWithoutOwnerAdjustment`|Quantity Without Owner Adjustment|double| | |12|2|
|`SubordinateOverrides`|Subordinate Overrides|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

