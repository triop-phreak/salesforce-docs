---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0829c584b23f22acad3a70aae6d8a93b66e5c5f59e7bd50f1ba30965267a2f3
title: Clone Sales Transaction (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-clone-sales-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-clone-sales-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68c3cfe10869d2f8c519143ac82fc5c1ceb4afe605fb3beab618e42947f54795
products:
  - Revenue Cloud
---

# Clone Sales Transaction (POST)

Create a clone of a sales transaction, such as a quote or an order. You can also clone a quote line item or an order item record with its related records and configurations.

This API supports the cloning of records for these objects.

-   Quote
-   QuoteLineItem
-   OrderItem
-   QuoteLineGroup
-   Order
-   OrderItemGroup

You can clone all items in a quote line group or order item group when the record to clone is a quote line group or an order item group record.

## Resource


```nolang
/connect/rev/sales-transaction/actions/clone
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v64.0/connect/rev/sales-transaction/actions/clone
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

This is a sample request to clone a record within a sales transaction.


```nolang
{
  "recordIds": ["0QLxx0000004CBYGA2"],
  "salesTransactionId": "0Q0xx0000004CE0CAM"
}
```

This is a sample request to clone all line items in a ramped group within a sales transaction.


```nolang
{
  "recordIds": ["0QLxx0000004CBYGA2"],
  "salesTransactionId": "0Q0xx0000004CE0CAM",
  "options": {
    "lineScope": "AllLines"
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recordIds`|String[]|ID of the record to be cloned. You can specify a single record ID only.|Required|64.0|
|`salesTransactionId`|String|ID of the sales transaction related to the record IDs to clone.|Required|64.0|
|`options`|[Clone Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-clone-options-input.md)|Specifies options to clone a ramp segment within a sales transaction. You can clone only the last ramp segment.|Optional|65.0|

## Response Body for POST

[Clone Sales Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-clone-sales-transaction-output.md)

