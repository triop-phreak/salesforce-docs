---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 055fc0496ff2578b50f1ec0944dc930b493db371c40d3136b6d61882de021183
title: Promotion Coupon Availability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-promotion-coupon-availability.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-promotion-coupon-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5a37e19097318c1f1141a887d07702989b21d776d018e7b033234448d5dc91a
products:
  - Revenue Cloud
---

# Promotion Coupon Availability

Output representation of the details of the coupon that's eligible for the promotion. Additionally, this representation specifies the reason for any coupon ineligibility.

## JSON Example


```nolang
{
  "couponDetails": {
    "coupon": {
      "couponCode": "COUPON_002",
      "endDateTime": null,
      "startDateTime": "2025-10-08T19:00:00.000Z",
      "status": "Active"
    },
    "couponAvailabilityMessage": null
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`coupon`|[Promotion Coupon](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-coupon-details.md)[]|Coupon that's eligible for the customers' cart.|Big, 66.0|66.0|
|`couponAvailability​Message`|String|Specifies the reason for coupon ineligibility for the promotion. Valid values are `MultipleActiveCoupons`, `NoActiveCoupons`, or `SingleActiveCouponLimitReached`.|Big, 66.0|66.0|

