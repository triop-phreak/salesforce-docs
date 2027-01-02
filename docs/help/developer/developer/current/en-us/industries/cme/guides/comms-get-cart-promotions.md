---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 057dacbb91bedf0e0189de651bb1309d70aed7958cb069bcdce5aa4e961f48e0
title: Get Cart Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-get-cart-promotions.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-get-cart-promotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f6392ab11fe1011cb14405dc9e6e7ac4503a1a74207c01a2de2363e40406d3
products:
  - Industry Solutions
---
# Get Cart Promotions

Retrieve all promotions for a specified opportunity, quote, or order.

```nolang
GET /v2/cpq/carts/cart_ID/promotions
```

This API supports the guest user enhancements that Salesforce introduced with the Winter ‘21 release. To encrypt and decrypt data for guest users, use the `UserSecurity` class with this API. See Guest User Technical Details.

For additional information, ​see UserSecurity Class and CPQ and Digital Commerce Changes for Guest Users.


## Remote Method

```nolang
getCartsPromotions
```

## Handlers

```nolang
REST Endpoint: APIPromotionsCartsCpqV2.cls
Implementation: EPCPromotionRuntimeService.cls
```

## Apex remote service

```nolang
CpqAppHandler
```


## Apex Remote Input Map

```nolang
methodName:getCartsPromotions
cartId:8011I000000TUaK
query:query
filters:vlocity_cmt__Code__c:Root-Promo
sortBy:Id
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).

## Resource Information

| Response Format | JSON                                                               |
| --------------- | ------------------------------------------------------------------ |
| Resource URL    | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/promotions` |


## Example Request

```nolang
GET /services/apexrest/vlocity_cmt/v2/cpq/carts/8011I000000TUaK/promotions?query=iphone&sortBy=Id&filters=vlocity_cmt__Code__c:Root-Promo
```

## Example Response

```nolang
{
  "totalSize": 1,
  "messages": [],
  "records": [
    {
      "messages": [],
      "actions": {
        "validatecart": {
          "rest": {
            "params": {},
            "method": "POST",
            "link": "/services/apexrest/vlocity_cmt/v2/cpq/carts/8011I000000TUaKQAW/validate"
          },
          "remote": {
            "params": {
              "cartId": "8011I000000TUaKQAW",
              "methodName": "runCartValidation"
            }
          },
          "client": {
            "params": {}
          }
        }
      },
      "displaySequence": 0,
      "Id": "a2j1I000000XzfWQAS",
      "Name": "Root-Promo",
      "vlocity_cmt__Code__c": "Root-Promo",
      "name": "Root-Promo",
      "code": "Root-Promo",
      "id": "a2j1I000000XzfWQAS",
      "category": "Qualified"
    }
  ]
}
```
