---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 881c7f8422869fedf7bbe427ce6a1bd21accb3fe647a89f5594fbdd41f3ae717
title: ForecastingQuota
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingquota.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingquota.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbcd00d008c22fc2e39fae84fafc511ef82d52f605d74f7001ad4f611cf39e4b
products:
  - Salesforce Platform
---

# ForecastingQuota

This object represents an individual user’s or territory’s quota for a specified time period. The Managed Quotas user permission is required for creating, updating, or deleting quotas. (Users can only edit their subordinates’ or child territories’ quotas, not their own.) The View All Forecasts permission is required to view any user's forecast, regardless of the forecast hierarchy. Available in API versions 25.0 and later. Forecast managers can view the forecasts of subordinates and territories below them in the forecast hierarchy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingQuota](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingquota.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ForecastingGroupItemId`|Forecasting Group Item ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|ForecastingQuota ID|id| |18| | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PeriodId`|Period ID|reference| |18| | |
|`ProductFamily`|Product Family|picklist| |255| | |
|`QuotaAmount`|Quota Amount|currency| | |18|0|
|`QuotaOwnerId`|Owner ID|reference| |18| | |
|`QuotaQuantity`|Quota Quantity|double| | |12|2|
|`StartDate`|Quota Month|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

