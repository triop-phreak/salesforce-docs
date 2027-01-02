---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aeaab9480e13b3e6a38ee20375f3f542011ee918efccaed55a32471c07e3f20
title: ForecastingSubmission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingsubmission.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingsubmission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61b1164873fa8727a373622ec9520fb86929aa9273d2345d2f159a48297276f5
products:
  - Salesforce Platform
---

# ForecastingSubmission

Represents a submitted forecast. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingSubmission](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingsubmission.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ForecastOwnerId`|User ID|reference| |18| | |
|`ForecastingGroupItemId`|Forecasting Group Item ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Submission ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLatest`|Is Latest|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Forecasting Submission|string| |255| | |
|`Note`|Note|textarea| |1000| | |
|`PeriodId`|Period ID|reference| |18| | |
|`PeriodStartDate`|Period Start Date|date| | | | |
|`ProductFamily`|Product Family|picklist| |40| | |
|`Status`|Status|picklist| |255| | |
|`SubmissionDateTime`|Submission Date Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

