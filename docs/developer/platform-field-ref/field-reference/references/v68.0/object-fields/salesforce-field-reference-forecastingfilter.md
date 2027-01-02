---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f64f874b0be5caf3f8ad7ecf17914ce6842b42b5a6673887962a45fd9f7d34d2
title: ForecastingFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8e3a5417656925006df915c585226f068ba9d4c94b1062d66fddfdbcc3c294c
products:
  - Salesforce Platform
---

# ForecastingFilter

Represents the custom filter for including or excluding data from opportunity forecasts. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingFilter](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingfilter.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`FilterLogic`|Filter Logic|string| |255| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`ForecastingTypeSourceId`|Forecasting Type Source ID|reference| |18| | |
|`Id`|Forecasting Filter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

