---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61806c89b472e46828d9d4df191843ebf9529b0a577a984251df86aa62f613ff
title: ForecastingFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingfact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21e81af0242586bde29a484e60394fd80b6439c063661a3f306ba86fe296bab3
products:
  - Salesforce Platform
---

# ForecastingFact

This object is read-only and links a ForecastingItem with its opportunities, such as opportunities that share the same owner or forecast category and have a closing date within the period of the forecasting item. Available in API versions 26 and greater.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingFact](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingfact.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ForecastCategoryName`|Forecast Category|picklist| |255| | |
|`ForecastedObjectId`|ForecastedObject ID|reference| |18| | |
|`ForecastedSubObjectId`|ForecastedSubObject ID|reference| |18| | |
|`ForecastingItemId`|Forecasting Item ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Fact ID|id| |18| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetValue`|Target Value|double| | |12|2|

