---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc2099d4155499c0f043c3ef496c3271fbe18c461288af7c3f7c47f27ce1a74b
title: Promotion Coupon Availability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotioncouponavailability.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotioncouponavailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e6b6e6f8097f869a122565866b8fb5884cd663891910013d6cab64ddac160af
products:
  - Marketing
---

# Promotion Coupon Availability

Output representation of the promotion coupon availability.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`coupon`|[Promotion Coupon](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotioncoupon.md)|Details of the coupon that is eligible for the promotion.|Small, 60.0|60.0|
|`couponAvailablity​Message`|String|Specifies reasons for coupon ineligibility for the promotion.|Small, 60.0|60.0|

Possible values are:

-   `MultipleActiveCoupons`: Multiple active coupons that are eligible for the cart on the activity date.
-   `NoActiveCoupon`: No coupons are active on the cart activity date
-   `SingleActiveCouponLimitReached`: Only one coupon is active on the cart activity date but it has reached its usage limit.

