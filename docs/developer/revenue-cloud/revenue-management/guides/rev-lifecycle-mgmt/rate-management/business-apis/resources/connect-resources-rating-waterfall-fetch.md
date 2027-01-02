---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12d9a7d0077ba03b645578d784665b8d4be99dd3fa40e09fab9280b235bab513
title: Rating Waterfall (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/business-apis/resources/connect-resources-rating-waterfall-fetch.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-rating-waterfall-fetch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4842701ade46373bcac43a8a83da8be8706e288e090c1ce34abd13bc9d33210
products:
  - Revenue Cloud
---

# Rating Waterfall (GET)

Get the persisted rating waterfall that stores the process logs. Rating waterfall provides insights into the internal rating process.

## Resource


```nolang
/connect/core-pricing/waterfall/{lineItemId}/{executionId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/waterfall/{Gold}/{2yHdNNEFOZr9jAe4gHS7}?tagsToFilter=UnitPrice&usageType=Rating
```

## Available Version

62.0

## HTTP Methods

GET

## Query Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`tagsTo​Filter`|String|Comma-separated tags to filter.|Optional|62.0|
|`usage​Type`|String|Usage type of the waterfall log record. Valid values are `Rating`; or `Pricing`—Specifies that the record type is `Pricing`. If this value is specified, the API creates a log of pricing waterfall. See [Pricing Waterfall](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_pricing_waterfall_post.htm). The default value is `Pricing`.|Optional|62.0|

## Response Body for GET

[Line Item Waterfall Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-rating-line-item-waterfall-response.md)

