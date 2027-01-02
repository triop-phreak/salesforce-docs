---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ca21a0259e4b5541287b37a96e31daf69c4ad10af5eaf413301c7c63c70408f
title: Add a Contract and Orders to an Existing Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-place-orders-contract.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-place-orders-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb91f4b4027c73593c64f57fcc2e70e3d505a83773b087d18122f4064b308873
products:
  - Revenue Cloud
---

# Add a Contract and Orders to an Existing Account

Here’s an example of a POST request using the [Create Contract-based Orders](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder-post.md) resource to create a contract—with child orders, order products, and custom objects—to an existing account.

## Example usage


```nolang
/services/data/v30.0/commerce/sale
```

## Example request body


```nolang
{
    "contract": [
        {
            "attributes": {
                "type": "Contract"
            },
            "AccountId": "001D000000JRDAv",
            "StartDate": "2013-08-01",
            "Status": "Draft",
            "ContractTerm": "1",
            "Test_Contract1__r": {
                "records": [
                    {
                        "attributes": {
                            "type": "Test_Contract1__c"
                        },
                        "Name": "Contract Custom Object"
                    }
                ]
            },
            "Orders": {
                "records": [
                    {
                        "attributes": {
                            "type": "Order"
                        },
                        "EffectiveDate": "2013-08-11",
                        "Status": "Draft",
                        "billingCity": "SFO-Inside-OrderEntity-1",
                        "Pricebook2Id": "01sD0000000G2NjIAK",
                        "OrderItems": {
                            "records": [
                                {
                                    "attributes": {
                                        "type": "OrderItem"
                                    },
                                    "PricebookEntryId": "01uD0000001c5toIAA",
                                    "quantity": "1",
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
      "type" : "Contract",
      "url" : "/services/data/v30.0/sobjects/Contract/800D0000000PIcMIAW"
    },
    "Id" : "800D0000000PIcMIAW",
    "Orders" : {
      "totalSize" : 1,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "Order",
          "url" : "/services/data/v30.0/sobjects/Order/801D0000000G0ylIAC"
        },
        "Id" : "801D0000000G0ylIAC",
        "OrderItems" : {
          "totalSize" : 1,
          "done" : true,
          "records" : [ {
            "attributes" : {
              "type" : "OrderItem",
              "url" : "/services/data/v30.0/sobjects/OrderItem/802D0000000CKoyIAG"
            },
            "Id" : "802D0000000CKoyIAG"
          } ]
        }
      } ]
    },
    "Test_Contract1__r" : {
      "totalSize" : 1,
      "done" : true,
      "records" : [ {
        "attributes" : {
          "type" : "Test_Contract1__c",
          "url" : "/services/data/v30.0/sobjects/Test_Contract1__c/a02D0000006YYKZIA4"
        },
        "Id" : "a02D0000006YYKZIA4"
      } ]
    }
  } ]
}
```

