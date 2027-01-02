---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bf2ce84c0ef3899df81042e3c62ebf092a7c4424a4641fa032f3a8190294a77
title: ConnectApi.CouponCodeRedemptionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-coupon-code-redemption.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-coupon-code-redemption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f55735f37688916061d174a97453778968f81e3e70c7d3b80fc329fe684ff5d
products:
  - Salesforce Platform
---

# ConnectApi.CouponCodeRedemptionInput

Input representation for coupon code redemption.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`buyer`|String|ID of the buyer account or email address for a guest user.|Required|60.0|
|`couponCodes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of coupon codes.|Required|58.0|
|`effectiveAccountId`|String|ID of the account.|Required|58.0–59.0|
|`transactionId`|String|ID of the transaction, which must be a valid cart ID.|Required|58.0|

