---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73529cfdc6593adce45a781f7fa4a72a71830edc94583c232ed545e8ff09f523
title: AccountForecastAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountforecastadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountforecastadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54a84443aaeee193b881b6b9b580ec5663e561375eb908ae87b6ba748a0f6c5b
products:
  - Salesforce Platform
---

# AccountForecastAdjustment

Represents the manual adjustments made to forecast values for a particular account.

For more information, see AccountForecastAdjustment in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountProdPeriodForecastId`|Account Product Period Forecast ID|reference| |18| | |
|`AdjustedById`|User ID|reference| |18| | |
|`AdjustedByName`|Adjusted By Name|string| |80| | |
|`AdjustmentComments`|Adjustment Comments|textarea| |2000| | |
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FromValue`|From Value|double| | |18|0|
|`Id`|AccountForecastAdjustment ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ToValue`|To Value|double| | |18|0|

