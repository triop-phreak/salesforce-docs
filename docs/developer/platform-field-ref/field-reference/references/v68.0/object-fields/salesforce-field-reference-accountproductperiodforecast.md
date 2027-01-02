---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d64421b7647b1cd1c050d2f8201198df2d2238f762ad15d07727ba35346969e
title: AccountProductPeriodForecast
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountproductperiodforecast.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountproductperiodforecast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5febdb970f7c8ec45e05705f73ae962b09efa0a3dead7b985fcafd8f3658700e
products:
  - Salesforce Platform
---

# AccountProductPeriodForecast

Represents the quantity and revenue information of opportunities, sales agreements, orders, and resultant forecasted quantities for a product in a particular time period of the forecast rolling period. Other than the fields AdjustedForecastQuantity and AdjustedForecastRevenue, no other fields of this object can be updated.

For more information, see AccountProductPeriodForecast in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccForecastPeriodMetricId`|Account Forecast Period Metric ID|reference| |18| | |
|`AccountProductForecastId`|Account Product Forecast ID|reference| |18| | |
|`AdjustedForecastedQuantity`|Adjusted Forecasted Quantity|double| | |18|0|
|`AdjustedForecastedRevenue`|Adjusted Forecasted Revenue|currency| | |18|0|
|`AdjustmentComments`|Adjustment Comments|textarea| |2000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentOrdersQuantity`|Current Orders Quantity|double| | |18|0|
|`CurrentOrdersRevenue`|Current Orders Revenue|currency| | |18|0|
|`ForecastedQuantity`|Forecasted Quantity|double| | |18|0|
|`ForecastedRevenue`|Forecasted Revenue|currency| | |18|0|
|`Id`|Account Product Period Forecast ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastCalculatedDate`|Last Calculated Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OpportunityQuantity`|Opportunity Quantity|double| | |18|0|
|`OpportunityRevenue`|Opportunity Revenue|currency| | |18|0|
|`PastOrdersQuantity`|Last Year's Orders Quantity|double| | |18|0|
|`PastOrdersRevenue`|Last Year's Orders Revenue|currency| | |18|0|
|`PeriodId`|Period ID|reference| |18| | |
|`SalesAgreementPlannedQuantity`|Sales Agreement Planned Quantity|double| | |18|0|
|`SalesAgreementPlannedRevenue`|Sales Agreement Planned Revenue|currency| | |18|0|
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

