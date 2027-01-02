---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee6ff62f3ca2b87d2ecd92129aeeef9e5f84436aea8bbe598a623e1002e395f1
title: Pricing Waterfall (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-pricing-waterfall-fetch.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-pricing-waterfall-fetch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01cfe52198473666444d5153f86b875c1674f7b8bf73a80c62dbb3331b5324b6
products:
  - Revenue Cloud
---

# Pricing Waterfall (GET)

Get the persisted price waterfall that stores the process logs. Price waterfall provides insights into every step of the pricing process.

If price waterfall persistence is disabled from Salesforce Pricing Setup in your org, this API doesn't return the waterfall details. You can view the waterfall details in the [Pricing API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_headless.htm) or [Price Context API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_price_context.htm) response if price waterfall is enabled in Salesforce Pricing Setup.

## Advanced Price Logs

You can set up advanced price logs to capture exception details for complex pricing elements. The API response captures input and output values to trace any exceptions. Refer to the diagnostic data available in the price waterfall details to identify and fix performance issues. See [Advanced Price Logs](https://help.salesforce.com/s/articleView?id=ind.pricing_advanced_price_log_settings.htm).

## Resource


```nolang
/connect/core-pricing/waterfall/{lineItemId}/{executionId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/waterfall/{Gold}/{2yHdNNEFOZr9jAe4gHS7}?tagsToFilter=UnitPrice
```

## Available Version

60.0

## HTTP Methods

GET

## Query Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`tagsTo​Filter`|String|Comma-separated tags to filter.|Optional|61.0|
|`usage​Type`|String|Usage type of the waterfall log record. Valid values are `Pricing`; `Discovery`; or `Rating`—Specifies that the record type is `Rating`. If this value is specified, the API creates a log of rating waterfall. See [Rating Waterfall](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_rating_waterfall_post.htm). The default value is `Pricing`.|Optional|62.0|

## Response Body for GET

[Line Item Waterfall Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-line-item-waterfall-response.md)

