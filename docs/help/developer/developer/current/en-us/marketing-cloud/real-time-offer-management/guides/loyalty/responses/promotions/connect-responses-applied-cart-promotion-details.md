---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72ca867db3ec0ff8cb5ad85f65a9b5f02864f8b24fba89efe1c5a9839d53a746
title: Applied Cart Promotion Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-applied-cart-promotion-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-applied-cart-promotion-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3186ccb7ccd345974b3d4a606f62a7fe3299616531da1b7d64a5ff8854ba3aea
products:
  - Marketing
---

# Applied Cart Promotion Details

The details of the cart-level promotions applied to the cart.

## JSON example

This example shows a sample response.


```nolang

        "appliedCartPromotionDetails": [
          {
            "cartAmountAfterDiscount": 99.5,
            "cartAmountBeforeDiscount": 99.5,
            "cartLevelDiscountAmount": 0,
            "displayName": "Get 10% off on Burger + Voucher",
            "isAutomatic": true,
            "nonPricingRewards": {
              "voucherRewards": [
                {
                  "voucherDefinitionId": "2Xaxx00000000XtCAI",
                  "voucherDefinitionName": "Voucher1"
                }
              ]
            },
            "promotionId": "0c8xx00000004y5AAA"
          },
          {
            "cartAmountAfterDiscount": 89.5,
            "cartAmountBeforeDiscount": 99.5,
            "cartLevelDiscountAmount": 10,
            "displayName": "10% off on Cart",
            "isAutomatic": true,
            "nonPricingRewards": {},
            "promotionId": "0c8xx00000005R7AAI"
          },
          {
            "cartAmountAfterDiscount": 99.5,
            "cartAmountBeforeDiscount": 99.5,
            "cartLevelDiscountAmount": 0,
            "displayName": "Cart Voucher",
            "isAutomatic": true,
            "nonPricingRewards": {
              "voucherRewards": [
                {
                  "voucherDefinitionId": "2Xaxx00000000XtCAI",
                  "voucherDefinitionName": "Voucher1"
                }
              ]
            },
            "promotionId": "0c8xx000000060bAAA"
          },
          {
            "cartAmountAfterDiscount": 79.5,
            "cartAmountBeforeDiscount": 99.5,
            "cartLevelDiscountAmount": 20,
            "isAutomatic": true,
            "nonPricingRewards": {},
            "promotionId": "0c8xx00000006wfAAA"
          },
          {
            "cartAmountAfterDiscount": 99.5,
            "cartAmountBeforeDiscount": 99.5,
            "cartLevelDiscountAmount": 0,
            "displayName": "LOY promotion",
            "isAutomatic": true,
            "nonPricingRewards": {
              "badgeRewards": [
                {
                  "loyaltyProgramBadgeId": "0w8xx0000000001AAA",
                  "badgeValidityEndDate": "2025-08-31T00:00:00.000Z",
                  "loyaltyProgramBadgeName": "badge1"
                }
              ],
              "fixedPointsRewards": [
                {
                  "loyaltyProgramCurrencyName": "NQP",
                  "loyaltyProgramCurrencyId": "0lcxx00000001FRAAY",
                  "points": 100
                }
              ]
            },
            "promotionId": "0c8xx0000000EpNAAU"
          },
          {
            "cartAmountAfterDiscount": 99.5,
            "cartAmountBeforeDiscount": 99.5,
            "cartLevelDiscountAmount": 0,
            "isAutomatic": true,
            "nonPricingRewards": {
              "multiplierPointsRewards": [
                {
                  "loyaltyProgramCurrencyName": "NQP",
                  "pointsExpirationDate": "2025-09-07T00:00:00.000Z",
                  "transactionJournalField": "TransactionJournal.TransactionAmount",
                  "loyaltyProgramCurrencyId": "0lcxx00000001FRAAY",
                  "multiplierValue": 44
                }
              ],
              "gameRewards": [
                {
                  "gameDefinitionId": "3GDxx0000004C92GAE",
                  "gameType": "Scratchcard",
                  "gameDefinitionName": "GD1"
                }
              ]
            },
            "promotionId": "0c8xx0000000Fv7AAE"
          }
        ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`cartAmount​AfterDiscount`|Double|The updated cart amount after the current promotion is applied.|Big, 65.0|65.0|
|`cartAmount​BeforeDiscount`|Double|Cart amount before the current promotion is applied.|Big, 65.0|65.0|
|`cartLevel​DiscountAmount`|Double|Total amount of discounts from promotions.|Big, 65.0|65.0|
|`couponCode`|String|Coupon code of the applied promotion.|Big, 65.0|65.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 code of the monetary currency assoaicted with the applied promotion.|Big, 65.0|65.0|
|`displayName`|String|Display name of the applied promotion.|Big, 65.0|65.0|
|`isAutomatic`|Boolean|Indicates whether the promotion is automatically applied for eligible carts (`true`) or not (`false`).|Big, 65.0|65.0|
|`nonPricing​Rewards`|Map\<String, Object>| |Big, 65.0|65.0|
|`promotionCode`|String|Code of the applied promotion.|Big, 65.0|65.0|
|`promotionId`|String|The ID of the applied promotion.|Big, 65.0|65.0|

The non-pricing rewards issued to customers as a part of the applied promotions. Possible rewards are:

-   `badgeRewards`: List of rewards for members in the form of badges.
-   `fixedPointsRewards`: List of rewards for members in the form of fixed number of loyalty points.
-   `gameRewards`: List of rewards in the form of games.
-   `multiplierPointsRewards`: List of rewards for members in the form of loyalty points that are calculated based on a multiplier and a transaction journal field.
-   `voucherRewards`: List of rewards in the form of vouchers.

