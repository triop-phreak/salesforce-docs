---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47f9b582c2eb8988c59d30fe3fa463fd2019bbe7eeafbd26abcb1f7d3cc7693d
title: Cart Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/promotions/connect-requests-cart-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-cart-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86c6f04e21fa9b8a92b107b32a5e338d8117f48caee640758a68dd18ffaa6b38
products:
  - Marketing
---

# Cart Input

The details of a cart and its line items that's used to evaluate and execute promotions.

## JSON example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cart`|Map\<String, Object>|Details of a cart and its line items used to evaluate and execute promotions. The payload must include _cartHeaderId__std_, which uniquely identifies the cart and is required for promotion evaluation and execution. Specify the applicable _currencyISOCode_ for the transaction. To evaluate or execute coupon-based promotions, include the _couponCode_, which must match an active coupon or promotion configured in the system. Along with the required parameters, provide cart-level details such as the total transaction amount, and cart line item details such as line item quantity and amount, _cartLineNetUnitPrice__std_ (required for evaluation of line-level and cross-line promotions), and product ID.|Required|65.0|

