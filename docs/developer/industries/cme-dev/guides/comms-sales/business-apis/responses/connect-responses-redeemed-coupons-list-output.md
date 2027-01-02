---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d9ba824dec48ba71e0f99519b046c7be9b940b00bf955ef328da9566b980b8f
title: Redeemed Coupons Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-redeemed-coupons-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-redeemed-coupons-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e61eb1750ea412ee53e680c0a2ec5293d3cf6c2074c3bb5453d6b864f2153dfb
products:
  - Industry Solutions
---

# Redeemed Coupons Response

Review all coupons already redeemed on a transaction, including each coupon’s associated promotion.

## JSON Example


```nolang
{
  "redeemedCoupons": [
    {
      "couponCode": "SAVE20",
      "promotionId": "0prxx0000002AbcAAE"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`redeemedCoupons`|[Redeemed Coupon Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-redeemed-coupon-output.md)[]|Coupons already redeemed on the specified transaction.|Optional|68.0|

