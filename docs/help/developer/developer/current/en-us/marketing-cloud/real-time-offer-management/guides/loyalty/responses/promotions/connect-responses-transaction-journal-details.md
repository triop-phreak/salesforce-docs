---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 419090b6283015b7be15f707cffece2c95983ca89abdfb8c9beb7594e17903fc
title: Transaction Journal Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-transaction-journal-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-transaction-journal-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3193b2283720de0e3060b86a59aefdeaffcab431e871d607be4518708d0266ee
products:
  - Marketing
---

# Transaction Journal Details

The details of the transaction journal that's created.

## JSON example

This example shows a sample response.


```nolang

    {
      "discountsAppliedList": [
        {
          "discountType": "ProvideDiscount",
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
          "discountPercent":10,
          "effectiveDate": "2025-10-09T00:00:00.000Z",
          "expirationDate": "2025-10-10T00:00:00.000Z",
          "faceValue": 100,
          "productId":"01txx0000006iTsAAI",
          "promotionId": "0c8SB000000HASn",
          "voucherCode": "SALE-4F8G-RT2P",
          "voucherDefinitionName": "$100 off",
          "voucherId": "0kDSB0000000LNp"
        }
      ]
    }

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`discounts​AppliedList`|[Discount Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-discount-details.md)[]|List of discounts applied to the cart for customers.|Big, 65.0|65.0|
|`games​AssignedList`|[Game Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-game-details.md)[]|List of games assigned to the customers.|Big, 65.0|65.0|
|`id`|String|The ID of the transaction journal that is created.|Big, 65.0|65.0|
|`voucher​IssuedList`|[Voucher Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-voucher-details.md)[]|List of vouchers issued to the customers.|Big, 65.0|65.0|

