---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 024ef87f58b542bda6b18ca5c046581f349b4521ddb0510a552b9d841f50dd9e
title: Coupon Usage Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-couponusage.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-couponusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb566e59e76f7f981c05d297b0f2a8bd89ca382bac239160694f10e222dcb5ca
products:
  - Marketing
---

# Coupon Usage Result

Represents the response for coupon usage increase and decrease POST method.

## Sample Response


```nolang
[
  {
    "couponCode": "QWERTY",
    "isSuccess": true,
    "redemptionLimit": 10,
    "redemptionLimitPerCustomer": 3,
    "remainingRedemptionCount": 6,
    "remainingRedemptionCountForCustomer": 1
  },
  {
    "couponCode": "ABCD",
    "errorMessage": "Coupon code doesn't exist.",
    "isSuccess": false
  }
]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`couponCode`|String|The code of the coupon for which usage has been increased or decreased.|Small, 62.0|62.0|
|`redemptionLimit`|Integer|The total number of times customers can redeem the coupon.|Small, 62.0|62.0|
|`remainingRedemptionCount`|Integer|The remaining number of times the coupon can be redeemed.|Small, 62.0|62.0|
|`redemptionLimitPerCustomer`|Integer|The total number of times each customer can redeem the coupon.|Small, 62.0|62.0|
|`remainingRedemptionCountForCustomer`|Integer|The remaining number of times the specified customer can redeem the coupon.|Small, 62.0|62.0|
|`isSuccess`|Boolean|Indicates whether the usage of the coupon was successfully increased or decreased.|Small, 62.0|62.0|
|`errorMessage`|String|The error message that contains the details of the why the coupon usage wasn’t updated.|Small, 62.0|62.0|

