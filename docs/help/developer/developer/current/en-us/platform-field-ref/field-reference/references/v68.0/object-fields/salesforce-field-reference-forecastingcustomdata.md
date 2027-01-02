---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5692a5c42cfac026a61c2e1849fa8accd3b1cc0df05384539cbfd38bd0361357
title: ForecastingCustomData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingcustomdata.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingcustomdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8df04806a4ef6d8b44b4a29b5409cef838b76f9e7795974f667c44eccbdae140
products:
  - Salesforce Platform
---

# ForecastingCustomData

Represents forecast data from external sources to display in the forecasts page. For example, risk or last year’s revenue. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingCustomData](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingcustomdata.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ForecastOwnerId`|User ID|reference| |18| | |
|`ForecastingGroupItemId`|Forecasting Group Item ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Custom Data ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PeriodId`|Period ID|reference| |18| | |
|`ProductFamily`|Product Family|picklist| |40| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

