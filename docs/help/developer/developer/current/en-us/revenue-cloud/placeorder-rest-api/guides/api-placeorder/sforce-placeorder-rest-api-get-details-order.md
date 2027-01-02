---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e8ce11dca2d9c48d813c7374ea447f3970684b34d13df301dd9f9e22b0b4667
title: Get Details About an Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-get-details-order.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-get-details-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41179dae0833d74ee1d899d0b9cbd98f0a47c7e5073d3b00dd33f27e4afd5da2
products:
  - Revenue Cloud
---

# Get Details About an Order

Here’s an example of a GET request using the [Order](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone.md) resource to query details about an order and its order products and custom object records.

## Example usage


```nolang
/services/data/v30.0/commerce/sale/order/801D0000000FzsM
```

## Example request body

None

## Example JSON response body


```nolang
{
  "totalSize" : 1,
  "done" : true,
  "records" : [ {
    "attributes" : {
      "type" : "Order",
      "url" : "/services/data/v30.0/sobjects/Order/801D0000000FzsMIAS"
    },
    "Id" : "801D0000000FzsMIAS",
    "OrderItems" : {
      "totalSize" : 2,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "OrderItem",
          "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CKIHIA4"
        },
        "Id" : "802D0000000CKIHIA4"
      }, {
        "attributes" : {
          "type" : "OrderItem",
          "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CKIGIA4"
        },
        "Id" : "802D0000000CKIGIA4"
      } ]
    },
    "Custom_Objects__r" : null
  } ]
}
```

