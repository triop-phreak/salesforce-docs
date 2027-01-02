---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64e38a92e3516fbe551bd600c2520727308972b6d1cca1bc1729964bbeb5d232
title: AccountForecastPeriodMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountforecastperiodmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountforecastperiodmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee3d2986c27d0d6c889b02df73fa2f0b9de4bfe2ec09d3d63869b922cc5b375f
products:
  - Salesforce Platform
---

# AccountForecastPeriodMetric

Represents records of account metrics which vary by period but are not specific for a product.

For more information, see AccountForecastPeriodMetric in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountForecastId`|Account Forecast ID|reference| |18| | |
|`AccountGrowthPercentage`|Account Growth Percentage|percent| | |5|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Account Forecast Period Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MarketGrowthPercentage`|Market Growth Percentage|percent| | |5|2|
|`Name`|Name|string| |255| | |
|`PeriodId`|Period ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

