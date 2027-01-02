---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b0935205b53ee446602a61aa690e14cbc25df37b2176e3da22fe7307c5e899d
title: Filter Details About an Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-filter-details-order.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-filter-details-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 877482a3580101a932c05b792f90d66e7b492206c3a364a4fe41766e9611a519
products:
  - Revenue Cloud
---

# Filter Details About an Order

Here’s an example of a GET request using the [Order](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone.md) resource to query details for order products with a certain start date for a given order.

## Example usage


```nolang
/services/data/v30.0/commerce/sale/order/801D0000000FzsM?order.orderItems.effectivedate=2013-08-05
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
      "totalSize" : 1,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "OrderItem",
          "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CKIHIA4"
        },
        "Id" : "802D0000000CKIHIA4"
      }]
    },
    "Custom_Objects__r" : null
  } ]
}
```

