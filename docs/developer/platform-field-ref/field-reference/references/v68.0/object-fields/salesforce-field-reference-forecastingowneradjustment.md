---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5df5541c7b6f626b51cbaf8bc6c744f4d71ca3f5a199804f09767414e3e396e1
title: ForecastingOwnerAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingowneradjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingowneradjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca560e8588ad20625798655024a48a597c5d1f7a5787e1838bd1201056bbc4a1
products:
  - Salesforce Platform
---

# ForecastingOwnerAdjustment

This object represents an individual forecast user’s adjustment of their own forecast, including territory forecasts they own, via a ForecastingItem. Available in API versions 33.0 and later. This object is different from the ForecastingAdjustment object, which represents managers’ adjustments of *subordinates’* and child territories’ forecasts.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingOwnerAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingowneradjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ForecastCategoryName`|Forecast Category|picklist| |40| | |
|`ForecastOwnerId`|User ID|reference| |18| | |
|`ForecastingGroupItemId`|Forecasting Group Item ID|reference| |18| | |
|`ForecastingItemCategory`|Forecasting Item Category|picklist| |40| | |
|`ForecastingItemId`|Forecasting Item ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Owner Adjustment ID|id| |18| | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerAdjustedAmount`|Owner Adjusted Amount|currency| | |18|0|
|`OwnerAdjustedQuantity`|Owner Adjusted Quantity|double| | |12|2|
|`OwnerAdjustmentNote`|Owner Adjustment Note|textarea| |255| | |
|`PeriodId`|Period ID|reference| |18| | |
|`ProductFamily`|Product Family|picklist| |40| | |
|`StartDate`|Period Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

