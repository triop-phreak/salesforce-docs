---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ec29387e66fe36f4d10e7e258b4486ce28336d71131278b1d8d37fb3f6add22
title: Get Eligible Promotions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-get-eligible-promotions.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-eligible-promotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee4e9422e571beb5c33b6f4d701dfa017642e17533740c795e87d571b1efd179
products:
  - Revenue Cloud
---

# Get Eligible Promotions (POST)

Get eligible promotions for line items within a quote or an order.

This API accepts line item IDs and sales transaction ID as the input and then initializes the context by filtering on the specific line items.

## Resource


```nolang
/revenue/transaction-management/sales-transactions/actions/get-eligible-promotions
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/transaction-management/sales-transactions/actions/get-eligible-promotions
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "salesTransactionId": "0Q0xx0000004EOECA2",
  "lineItemIds": [
    "0QLxx0000004E7eGAE",
    "0QLxx0000004GCeGAM",
    "0QLxx0000004E7gGAE"
  ]
}

```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`lineItemIds`|String[]|List of line item IDs to evaluate for promotions. The object type is auto-determined from the sales transaction ID.|Required|66.0|
|`salesTransactionId`|String|The sales transaction ID, such as an order ID or a quote ID, for the promotion evaluation.|Required|66.0|

## Response Body for POST

[Get Eligible Promotions](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-get-eligible-promotions-output.md)

