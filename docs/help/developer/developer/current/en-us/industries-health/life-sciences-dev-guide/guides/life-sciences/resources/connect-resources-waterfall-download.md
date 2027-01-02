---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 940b6db7d4e418bf404418c57be29f7cd0df088642609d3de43c728bd18a9563
title: Waterfall Download (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-waterfall-download.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-waterfall-download.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 503fd51635709f5c7c274598ae2ae563849e13db5744d28f3b391f73f14a2539
products:
  - Life Sciences
---

# Waterfall Download (POST)

Retrieves pricing waterfall data for multiple line items in a single request.

## Resource


```nolang
/connect/core-pricing/waterfalls/retrieve
```

## Available Version

67.0

## HTTP Methods

POST

## Query Parameters for POST

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`water​fall​View`|String|Controls how much detail is returned for each line item. Valid values are:<br/> <ul><li>`lsc-summary`: Runs a server-side optimization that removes elements that don't affect the net unit price, such as proration, formula pricing, zero-value adjustments, and hidden elements.</li></ul> <br/>If this parameter isn't specified, the API returns the complete waterfall from `PricingWaterfallLog`.|Optional|

## JSON example


```nolang
{
  "lineItems": [
    {
      "lineItemId": "0Q0fj0000005csfCAA",
      "executionId": "6719855753007"
    },
    {
      "lineItemId": "0Q0fj0000005csfCAB",
      "executionId": "6719855753008"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`lineItems`|List\<Object>|A list of line item and execution ID pairs used to retrieve pricing waterfall data.|Required|
|`lineItemId`|String|The Salesforce ID of the line item for which to fetch the pricing waterfall. This property is a child of each object in `lineItems`.|Required|
|`executionId`|String|The execution key that identifies which pricing run’s waterfall to fetch. A line item can have multiple pricing executions over time. This property is a child of each object in `lineItems`.|Required|

## Response Body for POST

[Waterfall Download Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-waterfall-download-output.md)

