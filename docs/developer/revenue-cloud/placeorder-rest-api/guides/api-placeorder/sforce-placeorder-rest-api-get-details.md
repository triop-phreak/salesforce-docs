---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 922610149614107c5f0b794f3a8465952b0e73acedbe22650772a73f2e31a430
title: Get Details About a Contract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-get-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-get-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efebb5abdd2e091119a7cb5496e7520d17447626fa2cba61cd7d3812ede29ff9
products:
  - Revenue Cloud
---

# Get Details About a Contract

Here’s an example of a GET request using the [Contract-based Orders](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder.md) resource to query details about a contract and its child orders, order products, and custom objects.

## Example usage


```nolang
/services/data/v30.0/commerce/sale/800D0000000PFHp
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
      "type" : "Contract",
      "url" : "/services/data/v30.0/sobjects/Contract/800D0000000PFHpIAO"
    },
    "Id" : "800D0000000PFHpIAO",
    "Orders" : {
      "totalSize" : 4,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "Order",
          "url" : "/services/data/v30.0/sobjects/Order/801D0000000FqzsIAC"
        },
        "Id" : "801D0000000FqzsIAC",
        "OrderItems" : {
          "totalSize" : 3,
          "done" : true,
          "records" : [ {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CJX0IAO"
            },
            "Id" : "802D0000000CJX0IAO"
          }, {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CJYDIA4"
            },
            "Id" : "802D0000000CJYDIA4"
          }, {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CKFCIA4"
            },
            "Id" : "802D0000000CKFCIA4"
          } ]
        },
        "Custom_Objects__r" : null
      }, {
        "attributes" : {
          "type" : "Order",
          "url" : "/services/data/v30.0/sobjects/Order/801D0000000FpNEIA0"
        },
        "Id" : "801D0000000FpNEIA0",
        "OrderItems" : {
          "totalSize" : 3,
          "done" : true,
          "records" : [ {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CIWBIA4"
            },
            "Id" : "802D0000000CIWBIA4"
          }, {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CIWCIA4"
            },
            "Id" : "802D0000000CIWCIA4"
          }, {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CIWDIA4"
            },
            "Id" : "802D0000000CIWDIA4"
          } ]
        },
        "Custom_Objects__r" : null
      }, {
        "attributes" : {
          "type" : "Order",
          "url" : "/services/data/v30.0/sobjects/Order/801D0000000FqztIAC"
        },
        "Id" : "801D0000000FqztIAC",
        "OrderItems" : null,
        "Custom_Objects__r" : null
      }, {
        "attributes" : {
          "type" : "Order",
          "url" : "/services/data/v30.0/sobjects/Order/801D0000000FpkNIAS"
        },
        "Id" : "801D0000000FpkNIAS",
        "OrderItems" : null,
        "Custom_Objects__r" : null
      } ]
    },
    "Test_Contract1__r" : null
  } ]
}
```

