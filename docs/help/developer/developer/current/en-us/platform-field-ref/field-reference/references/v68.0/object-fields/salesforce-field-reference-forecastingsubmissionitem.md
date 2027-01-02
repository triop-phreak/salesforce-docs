---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12235e89623d9cbf0d933de0b2627d8e4435acbf1d1b8447f7596ec513a7ad33
title: ForecastingSubmissionItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingsubmissionitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingsubmissionitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7826055eb78493f06ed77ee6bef37c762b456a0710b9d2782e209c6216b3860e
products:
  - Salesforce Platform
---

# ForecastingSubmissionItem

Represents the values for each forecast category in a submitted forecast. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingSubmissionItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingsubmissionitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ForecastingItemCategory`|Forecasting Item Category|picklist| |40| | |
|`ForecastingSubmissionId`|Forecasting Submission ID|reference| |18| | |
|`Id`|Forecasting Submission Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Forecasting Submission Item|string| |255| | |
|`Quantity`|Quantity|double| | |12|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

