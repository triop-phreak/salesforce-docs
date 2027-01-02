---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1359b6fd4ee4806f60a6fd4b39a54f2238b18e61a41f27e49492c9bd74db77f8
title: Delete Ramp Deal (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-delete-ramp-deal.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-delete-ramp-deal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0304dba6909ef685088041c08d50063f652d47148fcbdcc14ffb9e34185f0132
products:
  - Revenue Cloud
---

# Delete Ramp Deal (POST)

Delete a ramp deal to convert a ramped product to include a single quote line item or order item.

This API request deletes the segments related to the product. The API response includes the updated context with the context ID. You must call the Place Sales Transaction (POST) API by specifying this context ID to apply the ramp deal updates. See [Place Sales Transaction (POST) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_sales_transaction.htm).

This API is applicable when you're working with line ramps. To work with ramp deals for groups, you must use the Place Sales Transaction API and specify the `groupRampActions` property.

## Resource


```nolang
/connect/revenue-management/sales-transaction-contexts/{resourceId}/actions/ramp-deal-delete
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue-management/sales-transaction-contexts/{0QLxx0000004CfIGAU}/actions/ramp-deal-delete
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`resourceId`|String|ID of the context.|Required|62.0|

## Request Body for POST

**JSON Example**


```nolang
{
  "rampDealIds": [
    "0Q0xx0000004CDxCAM",
    "0QLxx0000004CSOGA2"
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`rampDeal​Ids`|String[]|Ramp identifier on the quote line item or order item.|Required|62.0|

## Response Body for POST

[Ramp Deal Service](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-ramp-deal-service-output.md)

