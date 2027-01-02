---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20d4f105a9b0962b800da6cc37ede95dafa20c28810ce293c1c10ebb5562058e
title: ForecastingUserPreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastinguserpreference.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastinguserpreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbc11c7bc0fbbc7d54c4b3695c8fa479d8394107fdab1bffdebb26a21acb6be7
products:
  - Salesforce Platform
---

# ForecastingUserPreference

Represents the forecasting selections that a user has made, such as display options, date range, forecasting type, and currency.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingUserPreference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastinguserpreference.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ExternalId`|External ID|string| |255| | |
|`ForecastAnythingPeriodDuration`|Forecast Anything Period Duration|int|9| | | |
|`ForecastAnythingPeriodType`|Forecast Anything Period Type|picklist| |255| | |
|`ForecastAnythingStartPeriod`|Forecast Anything Start Period|int|9| | | |
|`ForecastingDisplayedTypeId`|Forecasting Type ID|reference| |18| | |
|`ForecastingPeriodDuration`|Period Duration|int|9| | | |
|`ForecastingPeriodType`|Period Type|picklist| |255| | |
|`ForecastingStartPeriod`|Period Start|int|9| | | |
|`ForecastingViewCurrency`|Viewing Currency|string| |40| | |
|`Id`|Forecasting User Preference ID|id| |18| | |
|`IsForecastAnythingAggrEnabled`|Aggregate Forecasting Anything|boolean| | | | |
|`IsForecastingHideZeroRows`|Hide Zero Rows|boolean| | | | |
|`IsForecastingShowQuantity`|Show Quantity|boolean| | | | |
|`IsHideForecastingGuidedTour`|Hide Guided Tour|boolean| | | | |
|`IsHideForecastingQuotaColumn`|Hide Quota Column|boolean| | | | |
|`IsShowForecastingChangeSignals`|Show Change Signals|boolean| | | | |
|`IsShowForecastingQuotaAttainment`|Show Quota Attainment|boolean| | | | |
|`IsShowForecastingRoundedAmounts`|Show Rounded Amounts|boolean| | | | |

