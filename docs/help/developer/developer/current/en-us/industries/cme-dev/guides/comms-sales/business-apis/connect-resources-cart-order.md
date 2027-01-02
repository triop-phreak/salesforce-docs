---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05cdcbfd4588ddbd7ca8e9a625ffaae7094c8f0c71f7b996612e81436c54fe49
title: Create Order (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-resources-cart-order.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-cart-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 148fd6e6fbdf3034b3aa4613a7bf60f47731878401b2ab0e273383d0fd9d0cb5
products:
  - Industry Solutions
---

# Create Order (POST)

Use the Create Order API to create an order from a cart ID. When you provide both the inputs, the cart ID takes precedence. This API runs in synchronous mode to support only one order. The API takes a cart ID as a request and creates an order from a webcart as per the requested resource.

## Resource


```nolang
/connect/consumer/checkout
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/consumer/checkout
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

66.0

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`cartID`|String|Id of the cart.|Required|66.0|

## Request Body for POST

### JSON Example


```nolang

{
"cartId": "0a6xx000000039BAAQ",
}

```

## Response Body for POST


```nolang
[
    {
  "errors": [],
  "orderId": "801xx000003GlM3AAK"
}
```

