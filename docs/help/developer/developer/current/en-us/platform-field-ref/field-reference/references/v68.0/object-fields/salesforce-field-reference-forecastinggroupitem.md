---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff8d1885c16e5716f91063b8f2ae0eb8f2743e1d66578a041d46780d8a35f5b2
title: ForecastingGroupItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastinggroupitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastinggroupitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3444a643dd61efeb198f989e9581794f1bcb6aca0e9d23b2149fe2aad253d425
products:
  - Salesforce Platform
---

# ForecastingGroupItem

Represents the value within the picklist that is specified as the forecasting group for a forecast type. For example, if you have a forecasting group that identifies the industry an opportunity is part of, this object represents the value in the the industry picklist that’s chosen to be part of the group. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingGroupItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastinggroupitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayPosition`|Display Position|int|9| | | |
|`ForecastingGroupId`|Forecasting Group ID|reference| |18| | |
|`Id`|Forecasting Group Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SourceValueApiName`|Source Value API Name|string| |765| | |
|`SourceValueLabel`|Source Value Label|string| |765| | |
|`SourceValueTranslatedLabel`|Source Value Translated Label|string| |765| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

