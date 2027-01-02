---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16a534a64fb0863e76759f292e7f55286fd69dfbf06f142eff83b7e90c094016
title: ForecastingDisplayedFamily
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingdisplayedfamily.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingdisplayedfamily.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f79658fa20e5121e1c8bd8a7cced52d0320038df132aa208136ac245b4252827
products:
  - Salesforce Platform
---

# ForecastingDisplayedFamily

Represents the table in Forecasts Settings where an admin selects the product families that users can forecast on in Lightning Experience. This object is available in API version 40.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingDisplayedFamily](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingdisplayedfamily.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayPosition`|Display Position|int|9| | | |
|`Id`|Forecasting Displayed Family ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ProductFamily`|Product Family|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

