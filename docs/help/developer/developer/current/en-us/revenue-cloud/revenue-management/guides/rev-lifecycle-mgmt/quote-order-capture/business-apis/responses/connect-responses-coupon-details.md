---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0043e578bf6dbd30cdfa5f5a25baaf92e0443ce66626a820521e78d94396b61f
title: Promotion Coupon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-coupon-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-coupon-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b4a96cbf03af0598dfbc0fce13cf983ed0712ec2e70375c086e9ff14b4753d6
products:
  - Revenue Cloud
---

# Promotion Coupon

Output representation of the details of a coupon that's eligible for the recommended promotion.

## JSON Example


```nolang
{
  "coupon": {
    "couponCode": "COUPON_002",
    "endDateTime": null,
    "startDateTime": "2025-10-08T19:00:00.000Z",
    "status": "Active"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`couponCode`|String|Unique code of the coupon.|Big, 66.0|66.0|
|`endDateTime`|String|End date and time of the coupon.|Big, 66.0|66.0|
|`startDateTime`|String|Start date and time of the coupon.|Big, 66.0|66.0|
|`status`|String|Status of the coupon.|Big, 66.0|66.0|

