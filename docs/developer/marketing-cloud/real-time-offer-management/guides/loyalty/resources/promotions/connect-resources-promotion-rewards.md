---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e09ad516bb38dff820b989d5b048cf4960bf3d0843acea446622279badd6498
title: Promotion Reward Application (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/promotions/connect-resources-promotion-rewards.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-promotion-rewards.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40961d61118e9ba8850fb9bbc3d422b6912b989e8ba8fecdbd578cf806b89e49
products:
  - Marketing
---

# Promotion Reward Application (POST)

Create and process transaction journals for customer orders, and apply the relevant promotions for the orders.

## Resource


```nolang
/global-promotions-management/promotion-reward
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/promotion-reward
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

This example shows a sample request when journalCreationMode is CreateTransactionJournal.


```nolang
{
  "shouldCheckCouponUsageLimit": true,
  "journalCreationMode": "CreateTransactionJournal",
  "transactionJournalList": [
    {
      "ActivityDate": "2025-10-08T12:45:19Z",
      "JournalTypeId": "0lET10000004CQp",
      "ReferredPartyId": "003SB00000U84F0YAJ",
      "Quantity": "1",
      "TransactionAmount": "5000",
      "CurrencyIsoCode": "USD",
      "Status": "Processed",
      "appliedPromotions": [
        {
          "promotionId": "0c8SB000000HASnYAO",
          "promotionCode": "GET10OFF",
          "couponCode": "COUPON100",
          "rewards": [
            {
              "rewardType": "ProvideDiscount",
              "discountAmount": 15
            },
            {
              "rewardType": "IssueVoucher",
              "voucherDefinitionName": "$100 off",
              "voucherCode": "SALE-4F8G-RT2P",
              "voucherEffectiveDate": "2025-10-09",
              "voucherExpirationDate": "2025-10-10",
              "notes": "discount voucher"
            },
            {
              "rewardType": "AssignGame",
              "gameDefinitionName": "SpintheWheelGame",
              "gameExpirationDate": "2025-10-10"
            }
          ]
        }
      ]
    }
  ]
}
```

**JSON Example**

This example shows a sample request when journalCreationMode is DoNotCreate.


```nolang
{
  "shouldCheckCouponUsageLimit": true,
  "journalCreationMode": "DoNotCreate",
  "transactionJournalList": [
    {
      "ExternalTransactionNumber": "P1-981950",
      "ActivityDate": "2025-10-08T12:45:19Z",
      "JournalTypeId": "0lET10000004CQp",
      "ReferredPartyId": "003SB00000U84F0YAJ",
      "Quantity": "1",
      "TransactionAmount": "5000",
      "CurrencyIsoCode": "USD",
      "Status": "Processed",
      "appliedPromotions": [
        {
          "promotionId": "0c8SB000000HASnYAO",
          "promotionCode": "GET10OFF",
          "couponCode": "COUPON100",
          "rewards": [
            {
              "rewardType": "ProvideDiscount",
              "discountAmount": 15
            },
            {
              "rewardType": "IssueVoucher",
              "voucherDefinitionName": "$100 off",
              "voucherCode": "SALE-4F8G-RT2P",
              "voucherEffectiveDate": "2025-10-09",
              "voucherExpirationDate": "2025-10-10",
              "notes": "discount voucher"
            },
            {
              "rewardType": "AssignGame",
              "gameDefinitionName": "SpintheWheelGame",
              "gameExpirationDate": "2025-10-10"
            }
          ]
        }
      ]
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`journal​CreationMode`|String|Specifies whether to create a transaction journal record and, if so, where to store the data.|Required|66.0|
|`shouldCheck​CouponUsage​Limit`|Boolean|Indicates whether the API must execute the Coupon Usage Increase API to verify the coupon usage count and increase the redemption usage count of the specified coupon code (`true`) or not (`false`).|Optional|65.0|
|`transaction​JournalList`|List\<Map\<String, Object>>|The list of transaction inputs to process for promotion evaluation and reward application.|Required|65.0|

Possible values are:

-   `CreateTransactionJournal`—Creates a transaction journal record for each entry and uses that record's ID as the transaction reference to apply rewards and track coupon redemption. This value is applicable only when you have Loyalty Management enabled in your org.
-   `DoNotCreate`—Does not create a transaction journal record. You must provide `ExternalTransactionNumber` in each transactionJournalList entry, which is then used as the transaction reference.

## Response Body for POST

[Promotion Reward Application](https://developer.salesforce.com/docs/marketing/responses/promotions/connect-responses-promotion-reward-application-output.md)

