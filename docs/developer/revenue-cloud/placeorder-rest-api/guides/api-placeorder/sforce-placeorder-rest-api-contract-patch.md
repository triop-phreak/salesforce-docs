---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16fb4c8e3d8cc03f5be9fd14f0ef9daafcb676aa1f7f31504cdc0d857bfec984
title: Add Orders to an Existing Contract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-contract-patch.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contract-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90e92493cc431ff62c7c0be9689b6b9d8433aea65fc88546ba1f67aa86d11217
products:
  - Revenue Cloud
---

# Add Orders to an Existing Contract

Here’s an example of a PATCH request using the [Contract-based Orders](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder.md) resource to add new orders and order products to an existing contract.

## Example usage


```nolang
/services/data/v30.0/commerce/sale/800D0000000PFL8IAO
```

## Example request body


```nolang
{
   "contract": [
      {
      "attributes": {
         "type": "Contract"
            },
      "Id" : "800D0000000PFL8IAO", 
      "Orders": {
         "records": [
            {
            "attributes": {
               "type": "Order"
                  },
            "EffectiveDate": "2013-08-11",
            "Status": "Draft",
            "billingCity": "SFO-Inside-OrderEntity-1",
            "contractId": "800D0000000PFL8IAO",
            "pricebook2Id": "01sD0000000G2JbIAK",
            "OrderItems": {
               "records": [
                  {
                  "attributes": {
                     "type": "OrderItem"
                        },
                  "PricebookEntryId": "01uD0000001c5tjIAA",
                  "quantity": "12",
                  "UnitPrice": "10"
                     },
                  {
                  "attributes": {
                     "type": "OrderItem"
                        },
                  "PricebookEntryId": "01uD0000001cAkMIAU",
                  "quantity": "2",
                  "UnitPrice": "20"
                     }
                  ]
               }
            },
            {
            "attributes": {
               "type": "Order"
                   },
            "EffectiveDate": "2013-10-11",
            "Status": "Draft",
            "billingCity": "SFO-Inside-OrderEntity-1",
            "contractId": "800D0000000PFL8IAO",
            "pricebook2Id": "01sD0000000G2JbIAK",
            "OrderItems": {
               "records": [
                  {
                     "attributes": {
                        "type": "OrderItem"
                           },
                     "PricebookEntryId": "01uD0000001cAkRIAU",
                     "quantity": "11",
                     "UnitPrice": "10"
                        },
                     {
                     "attributes": {
                        "type": "OrderItem"
                        },
                     "PricebookEntryId": "01uD0000001cAkWIAU",
                     "quantity": "2",
                     "UnitPrice": "20"
                        },
                     {
                     "attributes": {
                        "type": "OrderItem"
                           },
                     "PricebookEntryId": "01uD0000001cAkgIAE",
                     "quantity": "14",
                     "UnitPrice": "10"
                        }
                    ]
                }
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
      "type" : "Contract"
    },
    "Orders" : {
      "totalSize" : 2,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "Order",
          "url" : "/services/data/v29.0/sobjects/Order/801D0000000G0xsIAC"
        },
        "Id" : "801D0000000G0xsIAC",
        "OrderItems" : {
          "totalSize" : 2,
          "done" : true,
          "records" : [ {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v29.0/sobjects/OrderItem/802D0000000CKoPIAW"
            },
            "Id" : "802D0000000CKoPIAW"
          }, {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v29.0/sobjects/OrderItem/802D0000000CKoQIAW"
            },
            "Id" : "802D0000000CKoQIAW"
          } ]
        }
      }, {
        "attributes" : {
          "type" : "Order",
          "url" : "/services/data/v29.0/sobjects/Order/801D0000000G0xtIAC"
        },
        "Id" : "801D0000000G0xtIAC",
        "OrderItems" : {
          "totalSize" : 3,
          "done" : true,
          "records" : [ {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v29.0/sobjects/OrderItem/802D0000000CKoRIAW"
            },
            "Id" : "802D0000000CKoRIAW"
          }, {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v29.0/sobjects/OrderItem/802D0000000CKoSIAW"
            },
            "Id" : "802D0000000CKoSIAW"
          }, {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v29.0/sobjects/OrderItem/802D0000000CKoTIAW"
            },
            "Id" : "802D0000000CKoTIAW"
          } ]
        }
      } ]
    }
  } ]
}
```

