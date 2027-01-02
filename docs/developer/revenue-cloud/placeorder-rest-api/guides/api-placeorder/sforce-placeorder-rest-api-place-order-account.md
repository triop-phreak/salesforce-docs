---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77e743657493e51100103a1e77065d9b316286b7a767534e1fb35f6ac01f5da9
title: Add an Order to an Existing Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-place-order-account.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-place-order-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2797d1d9b59c7ac9b2b7215c89217710d1d2295f9548a24bb73fbee58e8c5c9b
products:
  - Revenue Cloud
---

# Add an Order to an Existing Account

Here’s an example of a POST request using the [Create Order](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone-post.md) resource to create an order with order products for an existing account.

## Example usage


```nolang
/services/data/v30.0/commerce/sale/order
```

## Example request body


```nolang
{
   "order": [
   {
      "attributes": {
      "type": "Order"
      },
      "EffectiveDate": "2013-07-11",
      "Status": "Draft",
      "billingCity": "SFO-Inside-OrderEntity-1",
      "accountId": "001D000000JRDAv",
      "Pricebook2Id": "01sD0000000G2NjIAK",
      "OrderItems": {
         "records": [
            {
            "attributes": {
               "type": "OrderItem"
            },
            "PricebookEntryId": "01uD0000001c5toIAA",
            "quantity": "1",
            "UnitPrice": "15.99"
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
      "type" : "Order",
      "url" : "/services/data/v30.0/sobjects/Order/801D0000000G0ySIAS"
    },
    "Id" : "801D0000000G0ySIAS",
    "OrderItems" : {
      "totalSize" : 1,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "OrderItem",
          "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CKp8IAG"
        },
        "Id" : "802D0000000CKp8IAG"
      } ]
    }
  } ]
}
```

