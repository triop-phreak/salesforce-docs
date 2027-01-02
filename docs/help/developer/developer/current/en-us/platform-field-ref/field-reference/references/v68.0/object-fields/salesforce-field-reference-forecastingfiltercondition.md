---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6adac59f5549f6564e283f25d6289c98edd70d47f5c3451732d589ed3ed4f45e
title: ForecastingFilterCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingfiltercondition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingfiltercondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b11853e08cf6e98521e98cc2a8c58ad35f33b3e83e2b0ab773338711c1e54f8
products:
  - Salesforce Platform
---

# ForecastingFilterCondition

Represents the custom filter condition logic for including or excluding data from opportunity forecasts. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingFilterCondition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingfiltercondition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`FieldName`|Field Name|string| |255| | |
|`ForecastingFilterId`|Forecasting Filter ID|reference| |18| | |
|`Id`|Forecasting Filter Condition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`Operation`|Operation|picklist| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|string| |255| | |

