---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de2237edbde77320af27f47b6c19c3b040713d53667cf95a0296cfcbc2431424
title: ForecastingType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingtype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2787e65100a700b5cf2180ed81bfa09ed6cad7d4f29a8b7e2bfb3b89ab69a05
products:
  - Salesforce Platform
---

# ForecastingType

Used to identify the forecast type associated with ForecastingAdjustment, ForecastingOwnerAdjustment, ForecastingQuota, ForecastingFact, and ForecastingItem objects. Available in API version 30.0 and greater.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingtype.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanDisplayQuotas`|Can Display Quotas|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateType`|Date Type|picklist| |255| | |
|`DeveloperName`|API Name|string| |80| | |
|`ForecastingGroupId`|Forecasting Group ID|reference| |18| | |
|`HasAdjustments`|Has Adjustments|boolean| | | | |
|`HasOwnerAdjustments`|Has Owner Adjustments|boolean| | | | |
|`HasProductFamily`|Has Product Family|boolean| | | | |
|`Id`|Forecasting Type ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsAdvCurrencyMgmt`|Is Advanced Currency Management|boolean| | | | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsCdp`|Is Cdp|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPlatformType`|Is Platform Type|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastActivatedDate`|Last Activated Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`RoleType`|Role Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

