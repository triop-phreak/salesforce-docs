---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfcc7fe8d6d3ec7f1dca68fb0c3e5705bb0302d605177c36a37f0f125d3dd228
title: AccountProductForecast
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountproductforecast.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountproductforecast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c459f11a20e58117dda90f2487375b6a724a8cd3cfa3fdbf3b552e3014aeb350
products:
  - Salesforce Platform
---

# AccountProductForecast

Represents the cumulative values for planned quantities, opportunities, and orders of a sales agreement for a given product across all periods in that rolling time period.

For more information, see AccountProductForecast in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountForecastId`|Account Forecast ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Account Product Forecast ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProductInvalidForAccountForecast`|Product Not Valid For Account Forecasting|boolean| | | | |
|`IsSystemGenerated`|System Generated|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustedForecastedQuantity`|Total Adjusted Forecasted Quantity|double| | |18|0|
|`TotalAdjustedForecastedRevenue`|Total Adjusted Forecasted Revenue|currency| | |18|0|
|`TotalCurrentOrdersQuantity`|Total Current Orders Quantity|double| | |18|0|
|`TotalCurrentOrdersRevenue`|Total Current Orders Revenue|currency| | |18|0|
|`TotalForecastedQuantity`|Total Forecasted Quantity|double| | |18|0|
|`TotalForecastedRevenue`|Total Forecasted Revenue|currency| | |18|0|
|`TotalOpportunityQuantity`|Total Opportunity Quantity|double| | |18|0|
|`TotalOpportunityRevenue`|Total Opportunity Revenue|currency| | |18|0|
|`TotalPastOrdersQuantity`|Total Last Year's Orders Quantity|double| | |18|0|
|`TotalPastOrdersRevenue`|Total Last Year's Orders Revenue|currency| | |18|0|
|`TotalSalesAgreementPlannedQuantity`|Total Sales Agreement Planned Quantity|double| | |18|0|
|`TotalSalesAgreementPlannedRevenue`|Total Sales Agreement Planned Revenue|currency| | |18|0|

