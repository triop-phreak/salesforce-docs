---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c779b5aaa4bb23dc38aec13c6cac15f2f27d718ba943cdea6c56a2bb4939f649
title: Cart Input Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-cart-input-map.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-cart-input-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d67bfcff2188158456e43728d82645be6759613100c2b508cbbcfa718299a4f
products:
  - Marketing
---

# Cart Input Map

Input representation of the summary of the cart whose eligible promotions are to be fetched.

## Root XML tag

`CartInput​MapRepresentation`

## JSON examples

Here’s an example of the details of a customer’s cart whose eligible promotions are to be fetched:

**note:** Provide `contactId` to retrieve promotions related to a Person Account.


```nolang
{
    "cart": {
        "cartDetails": [
            {
                "activityStartDate": "2023-06-14T12:45:19Z",
                "contactId/loyaltyProgramMemberId/accountId": "003xx000004WjzAAAS",
                "transactionAmount": 499,
                "currencyISOCode": "USD",
                "engagementChannelId": "0eFxx0000000008EAA",
                "sourceLocationId/sourceLocation": "0YQxx0000000001GAA",
                "cartLineDetails": [
                    {
                        "cartLineProduct": "Burger",
                        "cartLineProductCode": "testProductCode",
                        "cartLineProductStockKeepingUnit": "testSKU",
                        "cartLineProductCatalog" : "Food",
                        "cartLineItemQuantity": 1,
                        "cartLineItemAmount": 100,
                        "cartLineProductCategory":"test"
                    }
                ]
            }
        ]
    }
}
```

Here’s an example of the details of a loyalty program member’s cart whose eligible loyalty program promotions are to be fetched:


```nolang
{
   "cart":{
      "cartDetails":[
         {
            "activityStartDate":"2023-06-14T12:45:19Z",
            "contactId/loyaltyProgramMemberId/accountId": "003xx000004WjzAAAS"
            "currencyISOCode":"INR",
            "transactionAmount":499,
            "membershipNumber":"Member-005",
            "cartLineDetails":[
               {
                  "cartLineProductId":"01txx0000006iTsAAI",
                  "cartLineProductCode": "AnyProductCode",
                  "cartLineProductStockKeepingUnit": "AnySKU",
                  "cartLineItemQuantity":2,
                  "cartLineItemAmount":99,
                  "cartLineProductCatalogId:"0ZSSB0000002d8X4AQ"
               },
               {
                  "cartLineProduct":"Coke",
                  "cartLineProductCode": "AnyProductCode",
                  "cartLineProductStockKeepingUnit": "AnySKU",
                  "cartLineItemQuantity":10,
                  "cartLineItemAmount":400,
                  "cartLineProductCatalog:"Beverages"
               }
            ]
         }
      ]
   }
}
```

Here’s an example to fetch eligible loyalty program promotions for accounts:


```nolang
{
    "cart": {
      "cartDetails": [
        {
          "activityStartDate": "2024-10-16T22:45:19Z",
          "accountId": "001xx000003H3NnAAK",
          "transactionAmount": 40,
          "currencyISOCode": "USD",
          "cartLineDetails": [
            {
              "cartLineProductCatalog": "Beverages",
              "cartLineProductCategory": "Coffee Creations",
              "cartLineProduct": "Caramel Latte",
              "cartLineItemQuantity": 5
            }
          ]
        }
      ]
    }
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cart`|Map\<String, Object>|Fields configured in the **Cart** and **CartLine** nodes of the _CartDetailGetEligiblePromotion_ context service definition in your org. These fields represent the details of a cart and its line items whose eligible promotions are to be fetched. To get eligible promotions associated with a loyalty program member’s cart, the required parameters are `membershipNumber` or `loyaltyProgramMemberId` or `currencyISOCode`. For other eligible promotions, the required parameters are `contactId`, `contactLastName`, or `contactEmail` or `currencyISOCode`. Along with the required parameters, provide specific details of a cart, such as the total transaction amount, and the cart line item details, such as the line item quantity and amount, the product ID or name, the product catalog ID or name, the product code, and the product stock keeping unit.|Required|60.0|
|`context​InstanceId`|String|ID of the context instance.|Optional|65.0|

