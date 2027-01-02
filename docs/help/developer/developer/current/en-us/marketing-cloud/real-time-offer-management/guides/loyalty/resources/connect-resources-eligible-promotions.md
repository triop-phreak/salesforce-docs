---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72e4a5f490064d90876046feabe2bd757669093bba3d811e6f97b504ad0b1485
title: Eligible Promotions List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-eligible-promotions.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-eligible-promotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f8a2412ba4c6966222e7f70c9c0943aebdb00575304672c16b686ba9f82d97f
products:
  - Marketing
---

# Eligible Promotions List (POST)

Get eligible promotions and their associated rewards for a cart and its line items, or for a Loyalty Program Member. When used in a Loyalty context, this resource checks PromotionPartyUsage for the member and excludes promotions whose usage limit is reached.

## Special Access Rules

You must have the Context Definitions and Context Rule Library settings enabled in your Salesforce org. To use this resource for Loyalty promotion limit enforcement, Global Promotions Management (GPM) must also be enabled, and the Track Member Progress for Engagement Trails Using Promotion Party Usage feature setting must be active so that PromotionPartyUsage.UsageCount is tracked for Loyalty Program Members.

When GPM is enabled with Loyalty, call this resource before processing a transaction journal to enforce promotion limits. The resource evaluates the PromotionPartyUsage record for the party (Account, Contact, or Loyalty Program Member) against the configured PromotionLimit. Promotions that have reached their limit are excluded from the response.

Pass the promotions returned by this resource as the appliedPromotions array in the [Transaction Journals Execution](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_loyalty_program_realtime.htm) request. This ensures only eligible promotions are applied to the transaction.

Promotion limits aren't enforced if appliedPromotions is omitted from the Transaction Journals Execution request.

## Resource


```nolang
/global-promotions-management/eligible-promotions
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/eligible-promotions
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**Root XML Tag**

`CartInput​MapRepresentation`

**JSON Examples**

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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cart`|Map\<String, Object>|Fields configured in the **Cart** and **CartLine** nodes of the _CartDetailGetEligiblePromotion_ context service definition in your org. These fields represent the details of a cart and its line items whose eligible promotions are to be fetched. To get eligible promotions associated with a loyalty program member’s cart, the required parameters are `membershipNumber` or `loyaltyProgramMemberId` or `currencyISOCode`. For other eligible promotions, the required parameters are `contactId`, `contactLastName`, or `contactEmail` or `currencyISOCode`. Along with the required parameters, provide specific details of a cart, such as the total transaction amount, and the cart line item details, such as the line item quantity and amount, the product ID or name, the product catalog ID or name, the product code, and the product stock keeping unit.|Required|60.0|
|`context​InstanceId`|String|ID of the context instance.|Optional|65.0|

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`ruleLibrary​ApiName`|String|API Name of an active Rule Library with the usage type as Global Promotion Management. This parameter allows the API to check the eligibility of the cart against the Promotions associated with the specified Rule Library. This parameter is required if there are multiple active rule libraries configured with the Usage Type as Global Promotion Management.|Optional|59.0|

## Response Body for POST

[Eligible Promotions List](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-eligible-promotions-list.md)

