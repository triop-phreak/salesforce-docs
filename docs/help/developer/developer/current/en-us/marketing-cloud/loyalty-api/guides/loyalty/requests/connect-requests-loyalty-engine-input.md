---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2daf0b3a9137a7b366f9ce506e312e4b626688822ff58208d7d06c70c5bed98
title: Loyalty Engine Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-loyalty-engine-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-engine-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f499d56a86237ca4003002f65804f53a5d23de84476a2f73d0c4705f3db8b19b
products:
  - Loyalty Management
---

# Loyalty Engine Input

Input representation of the Loyalty Engine Runtime API.

## Root XML tag

`<loyaltyEngineInput>`

## JSON example

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-api/loyalty-connect-interchangeable-request-fields.md).

Here's a sample request to pass loyalty engine runtime details.

**note:** To enforce promotion limits, include the appliedPromotions array inside each transaction journal entry in the request. Promotion limits are not evaluated if this array is absent. Use the [Eligible Promotions List (POST)](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_eligible_promotions.htm) resource to retrieve the list of promotions that haven't reached their limit, and pass the result as appliedPromotions. For coupon-based promotions with usage limits, also set shouldCheckCouponUsageLimit to true at the top level of the request.


```nolang
{
  "shouldCheckCouponUsageLimit": true,
  "transactionJournals": [
    {
      "ActivityDate": "2022-01-04T12:45:19Z",
      "JournalDate": "2022-01-04T00:45:19Z",
      "Brand": "",
      "Establishment": "Apple",
      "ExternalTransactionNumber": "P1-981950",
      "JournalTypeId": "0lET10000004CQp",
      "LoyaltyProgramId": "0lpT10000004CdN",
      "MemberId": "0lMT10000004CfA",
      "TransactionAmount": "117",
      "TransactionLocation": "HitechCity",
      "VoucherCode": "",
      "Origin": "asdf",
      "Distance": "5",
      "Destination": "Hyderabad",
      "FlightNumber": "SF-Ran-001",
      "Status": "Pending"
    }
  ],
  "runSetting": {
    "isSimulation": true
  }
}
```

**note:** Provide `contactId` to retrieve rewards related to a Person Account.

Using the transaction journal ID:


```nolang
{
  "transactionJournals": [
    {
      "Id": "0lVxx00000000cj"
    }
  ],
  "runSetting": {
    "isSimulation": true
  }
}
```

Sample payload to retrieve rewards assigned to accounts.


```nolang
{
    "transactionJournals": [
      {
        "ActivityDate": "2024-11-27T12:45:19Z",
        "JournalTypeId": "0lERM00000001Bb2AI",
        "LoyaltyProgramId": "0lpRM00000002YTYAY",
        "ReferredPartyId": "001xx000003H3NnAAK",
        "Status": "Pending",
        "ProductId": "01txx0000006i44AAA",
        "ProductCategoryId": "0ZGxx0000000001GAA",
        "Quantity": "1",
        "TransactionAmount": "42",
        "appliedPromotions": [
          {
            "promotionId": "0c8xx00000000mPAAQ",
            "rewards": [
              {
                "rewardType": "Discount",
                "discountAmount": 5
              },
              {
                "rewardType": "Discount",
                "discountAmount": 10
              },
              {
                "rewardType": "Voucher",
                "voucherDefinitionName": "Voucher2",
                "voucherExpirationDate": "2025-08-07",
                "voucherEffectiveDate": "2024-08-08",
              },
              {
                "rewardType": "Game",
                "gameDefinitionName": "TestPostFacto",
              },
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
|`shouldCheckCouponUsageLimit`|Boolean|Indicates whether the coupon usage limit check is enabled.|Required|62.0|
|`transactionJournals`|[Loyalty Engine Input Map](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-engine-input-map.md)|Represents the transaction journals records to process.|Required|54.0|
|`runSetting`|[Loyalty Engine Run Settings Input](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-engine-run-settings.md)|Loyalty runtime setting to run the simulation on the transaction journals.|Required for simulation, otherwise optional|55.0|

