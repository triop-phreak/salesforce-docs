---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79704668a3e39cf2d59362bdb266a3e3ac4a35077e76b827810083ded94f727a
title: Promotion Reward Application Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/promotions/connect-requests-promotion-reward-application-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-reward-application-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f26ad9302995bfb02628d2404393b7e7b106d71b13376e5a708d8d5880eacae
products:
  - Marketing
---

# Promotion Reward Application Input

The details required to create transaction journals. The request includes a list of transaction journals, which are to be created. It includes the list of promotions applied along with the rewards. If any of the rewards aren't applied, then everything is rolled back. No partial rewards are applied.

## JSON example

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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`journal​CreationMode`|String|Specifies whether to create a transaction journal record and, if so, where to store the data.|Required|66.0|
|`shouldCheck​CouponUsage​Limit`|Boolean|Indicates whether the API must execute the Coupon Usage Increase API to verify the coupon usage count and increase the redemption usage count of the specified coupon code (`true`) or not (`false`).|Optional|65.0|
|`transaction​JournalList`|List\<Map\<String, Object>>|The list of transaction inputs to process for promotion evaluation and reward application.|Required|65.0|

Possible values are:

-   `CreateTransactionJournal`—Creates a transaction journal record for each entry and uses that record's ID as the transaction reference to apply rewards and track coupon redemption. This value is applicable only when you have Loyalty Management enabled in your org.
-   `DoNotCreate`—Does not create a transaction journal record. You must provide `ExternalTransactionNumber` in each transactionJournalList entry, which is then used as the transaction reference.

