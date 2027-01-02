---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 421cbc6c64868c892985beb7c961b166279e420fe20b20850530ca12f6ffc090
title: View Ramp Deal (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-view-ramp-deal.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-view-ramp-deal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a845968e64c90c045603559e0a40a5d376cae900eb14eb67e5f0ee69a6896b7
products:
  - Revenue Cloud
---

# View Ramp Deal (GET)

View a ramp deal related to a quote line item or an order item.

This API request retrieves the segments if the ramp deal already exists. This API is applicable when you're working with line ramps. To work with ramp deals for groups, you must use the Place Sales Transaction API and specify the `groupRampActions` property.

## Resource


```nolang
/connect/revenue-management/sales-transaction-contexts/{resourceId}/actions/ramp-deal-view
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue-management/sales-transaction-contexts/{0QLxx0000004CSOGA2}/actions/ramp-deal-view?transactionId=0Q0xx0000004CDxCAM&transactionLineId=0QLxx0000004CSOGA2
```

## Available Version

62.0

## HTTP Methods

GET

## Path Parameter for GET

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`resourceId`|String|ID of the quote line item, order item, or context.|Required|62.0|

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`transaction​Id`|String|ID of the quote or order required to hydrate the context and retrieve the quote lines.|Required|62.0|
|`transaction​LineId`|String|ID of the quote or order line required to retrieve the segmented details.|Required|62.0|

## Response Body for GET

[Ramp Deal Service](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-ramp-deal-service-output.md)

