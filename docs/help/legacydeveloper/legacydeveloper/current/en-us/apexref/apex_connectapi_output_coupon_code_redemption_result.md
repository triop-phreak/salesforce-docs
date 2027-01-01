---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c7e950298f2627d59ff372b574f1728d97efb0ac728e5dd92ea33f7c42ab080b
title: ConnectApi.CouponCodeRedemptionResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_coupon_code_redemption_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_coupon_code_redemption_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f3abb07d8aef7d66d8f8dd8573108a5b348bc18c667bc95703812a8b6ec02ae
description: Coupon code redemption result.
---
# ConnectApi.CouponCodeRedemptionResult

Coupon code redemption result.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| availableRedemptions | Integer | Number of coupon code redemptions available. | 58.0 |
| couponCode | String | Coupon code. | 58.0 |
| errorMsg | String | Error message when coupon code redemption isn’t successful. | 58.0 |
| isSuccess | Boolean | Specifies whether increasing or decreasing the coupon code redemption is successful (true) or not (false). | 58.0 |
| redemptionLimit | Integer | Number of coupon code redemptions allowed. | 58.0 |