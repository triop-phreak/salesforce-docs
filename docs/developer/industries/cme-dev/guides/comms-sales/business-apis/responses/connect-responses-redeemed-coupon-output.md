---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 161a1efc5e3f02dd71f4f580df88294e7be464ad9ba62b132bcfad9ef844bfdd
title: Redeemed Coupon Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-redeemed-coupon-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-redeemed-coupon-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34dc39330e221d0fd48de1b28024a1d5a5e64bf553a1bd4e2883440353a9baba
products:
  - Industry Solutions
---

# Redeemed Coupon Output

Review an individual coupon code that has already been redeemed for a transaction.

## JSON Example


```nolang
{
  "couponCode": "SAVE20",
  "promotionId": "0prxx0000002AbcAAE"
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`couponCode`|String|Coupon code redeemed on the transaction.|Optional|68.0|
|`promotionId`|String|Promotion ID that the coupon applies to.|Optional|68.0|

