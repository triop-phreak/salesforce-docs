---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85dd805b8a47295dff3e3a008bf98e52b8d3bf41997decf48757e5d245e7c99f
title: Add Order Products to an Existing Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-add-orderprod.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-add-orderprod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8589609b36a9aafeba93b04e327f14b1e4ee6aab19e4563615bfe80b30152ff1
products:
  - Revenue Cloud
---

# Add Order Products to an Existing Order

Here’s an example of a PATCH request using the [Order](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone.md) resource to add order products to an existing order.

## Example usage


```nolang
/services/data/v30.0/commerce/sale/order/801D0000000Frh8
```

## Example request body


```nolang
{
    "order": [
        {
            "attributes": {
                "type": "Order"
            },
            "Id":"801D0000000Frh8",
            "OrderItems": {
                "records": [
                    {
                        "attributes": {
                            "type": "OrderItem"
                        },
                        "PricebookEntryId": "01uD0000001cCd1",
                        "quantity": "1",
                        "UnitPrice": "100",
                        "orderId": "801D0000000Frh8"
                    },
                    {
                        "attributes": {
                            "type": "OrderItem"
                        },
                        "PricebookEntryId": "01uD0000001cCd1",
                        "quantity": "2",
                        "UnitPrice": "200",
                        "orderId": "801D0000000Frh8"
                    }
                ]
            }
        }
    ]
}
```

## Example JSON response body


```nolang
{
  "totalSize" : 1,
  "done" : true,
  "records" : [ {
    "attributes" : {
      "type" : "Order"
    },
    "OrderItems" : {
      "totalSize" : 2,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "OrderItem",
          "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CJtMIAW"
        },
        "Id" : "802D0000000CJtMIAW"
      }, {
        "attributes" : {
          "type" : "OrderItem",
          "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CJtNIAW"
        },
        "Id" : "802D0000000CJtNIAW"
      } ]
    }
  } ]
}
```

