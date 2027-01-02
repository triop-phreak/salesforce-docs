---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c973e0fcefe527f77da5f1390ceb4dfca180ce19d427a95a374214cbcc99dd17
title: Filter Details About a Contract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-filter-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-filter-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7463156716fa9cc7e853bf9edb1010b9de64a758efbccb8d8d00ff72fe350fb8
products:
  - Revenue Cloud
---

# Filter Details About a Contract

Here’s an example of a GET request using the [Contract-based Orders](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder.md) resource to query a given contract’s activated orders.

## Example usage


```nolang
/services/data/v30.0/commerce/sale/800D0000000PFL8?contract.orders.StatusCode='Activated'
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
      "totalSize" : 1,
      "done" : true,
      "records" : [ {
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
      } ]
    },
    "Test_Contract1__r" : null
  } ]
}
```

