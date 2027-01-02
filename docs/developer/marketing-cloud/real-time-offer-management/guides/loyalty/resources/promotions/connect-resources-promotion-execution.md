---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d57e1c69ad91f895e5688b7fd5a43b8734d3ca241250176a67df4645d212660a
title: Promotion Evaluation and Execution (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/promotions/connect-resources-promotion-execution.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-promotion-execution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f1b256d0ff4a88b4eec503111db3ec7b1318307d2d2423a25b253c3b0046561
products:
  - Marketing
---

# Promotion Evaluation and Execution (POST)

Evaluate cart details and return the adjusted price of cart and line items after applying eligible promotions based on the selected promotion evaluation and execution method.

## Resource


```nolang
/global-promotions-management/promotion-execution
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/promotion-execution
```

## Available Version

65.0

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`rule​LibraryApiName`|String|API Name of an active Rule Library with the usage type as Global Promotion Management. This parameter allows the API to check the eligibility of the cart against the promotions associated with the specified rule library. This parameter is required if there are multiple active rule libraries configured with the Usage Type as Global Promotion Management.|Optional|65.0|

## Request Body for POST

**JSON Example**


```nolang
{
  "cart": {
    "cartDetails": [
      {
        "cartHeaderId__std": "01ddf0000003kfMAAW",
        "activityStartDate": "2023-06-14T12:45:19Z",
        "contactId/contactEmail/contactLastName/loyaltyProgramMemberId/membershipNumber/accountId": "003xx000004WjzAAAS",
        "transactionAmount": 110,
        "currencyISOCode": "USD",
        "engagementChannelId": "0eFxx0000000008EAA",
        "sourceLocationId/sourceLocation": "0YQxx0000000001GAA",
        "cartPromotionAdditionalInformation__std": [
          {
            "cartCouponCode__std": "CART5"
          }
        ],
        "cartLineDetails": [
          {
            "cartLineProductId": "01txx0000006kfMAAQ",
            "cartLineItemQuantity": 2,
            "cartLineItemAmount": 100,
            "cartLineItemId": "abcd1",
            "cartLineNetUnitPrice__std": 50,
            "cartLinePromotionAdditionalInformation__std": [
              {
                "cartLineCouponCode__std": "PIZZA5"
              }
            ]
          },
          {
            "cartLineProductId": "01txx0000006kfNAAQ",
            "cartLineItemQuantity": 2,
            "cartLineItemAmount": 10,
            "cartLineItemId": "abcd2",
            "cartLineNetUnitPrice__std": 5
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
|`cart`|Map\<String, Object>|Details of a cart and its line items used to evaluate and execute promotions. The payload must include _cartHeaderId__std_, which uniquely identifies the cart and is required for promotion evaluation and execution. Specify the applicable _currencyISOCode_ for the transaction. To evaluate or execute coupon-based promotions, include the _couponCode_, which must match an active coupon or promotion configured in the system. Along with the required parameters, provide cart-level details such as the total transaction amount, and cart line item details such as line item quantity and amount, _cartLineNetUnitPrice__std_ (required for evaluation of line-level and cross-line promotions), and product ID.|Required|65.0|

## Response Body for POST

[Cart](https://developer.salesforce.com/docs/marketing/responses/promotions/connect-responses-cart.md)

