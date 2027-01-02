---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eed5a216302245267985936416097021503471f25aeb186f2345cb8722183049
title: Promotion Reward Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-promotion-reward-application-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-reward-application-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac6d608f998c809c80c2b486a793ed2b32073932e81deab0bc10e2d6c08f6648
products:
  - Marketing
---

# Promotion Reward Application

Output representation details of the transaction journals that are created and processed.

## JSON example

This example shows a sample response.


```nolang
{
  "transactionJournalList": [
    {
      "discountsAppliedList": [
        {
          "discountAmount": 15
        }
      ],
      "gamesAssignedList": [
        {
          "gameDefinitionName": "SpintheWheelGame",
          "gameExpirationDate": "2025-10-10T00:00:00.000Z",
          "gameParticipantRewardId": "3PRSB0000004LFZ"
        }
      ],
      "id": "0lVSB00000E76ev",
      "voucherIssuedList": [
        {
          "effectiveDate": "2025-10-09T00:00:00.000Z",
          "expirationDate": "2025-10-10T00:00:00.000Z",
          "faceValue": 100,
          "promotionId": "0c8SB000000HASn",
          "voucherCode": "SALE-4F8G-RT2P",
          "voucherDefinitionName": "$100 off",
          "voucherId": "0kDSB0000000LNp"
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`transaction​JournalList`|[Transaction Journal Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-transaction-journal-details.md)[]|List of the transaction journals that are processed and created.|Big, 65.0|65.0|

