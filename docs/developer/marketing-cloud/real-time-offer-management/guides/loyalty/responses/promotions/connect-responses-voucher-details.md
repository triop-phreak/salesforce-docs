---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04334819182b88ace2d71050b5165597d57dcbceb2eaf171d70b7dccc84149eb
title: Voucher Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-voucher-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-voucher-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28f763fb18acb4d3c56d64791ae4ceeefa30886d886c873c4cdb83ca1157ef99
products:
  - Marketing
---

# Voucher Details

The details of the voucher that's issued to the customer.

## JSON example

This example shows a sample response.


```nolang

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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`discountPercent`|Integer|Discount percentage associated with the voucher.|Big, 65.0|65.0|
|`effectiveDate`|String|Date when the voucher goes into effect.|Big, 65.0|65.0|
|`expirationDate`|String|Date on which the voucher expires.|Big, 65.0|65.0|
|`faceValue`|Double|Value of the voucher.|Big, 65.0|65.0|
|`productId`|String|The ID of the product in the voucher issued.|Big, 65.0|65.0|
|`promotionId`|String|The ID of the promotion associated with the voucher.|Big, 65.0|65.0|
|`voucherCode`|String|Code of the voucher issued.|Big, 65.0|65.0|
|`voucher​DefinitionName`|String|Name of the voucher definition.|Big, 65.0|65.0|
|`voucherId`|String|The ID of the voucher issued.|Big, 65.0|65.0|

