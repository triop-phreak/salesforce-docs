---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20dfabbcb7269a0b0effe81e3d052c238006a365d882fd2362f0d08fd11c7b92
title: Coupon Usage Increase (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-couponusageincrease.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-couponusageincrease.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76003a8c52a90de7e769582877a0839377b92a3798666a675bfbe1fe5287a790
products:
  - Marketing
---

# Coupon Usage Increase (POST)

Increase the usage count of a list of coupons.

## Resource


```nolang
/global-promotions-management/coupons/usage-increase
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/coupons/usage-increase
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "couponCodeList": [
    "QWERTY",
    "ABCD"
  ],
  "activityDateTime": "2024-10-05T12:45:19Z",
  "externalTransactionNumber": "0lVxx000000006T",
  "customerId": "0lMxx0000000001"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`couponCodeList`|List\<String>|The codes of the list of coupons for which the usage must be increased or decreased.|Required|62.0|
|`activity​DateTime`|DateTime|The date and time at which the customer redeemed the coupon.|Required|62.0|
|`external​Transaction​Number`|String|The externally generated unique identifier of cart for which the customer redeemed the coupon. This ID must be the same in both the decrease and increase usage APIs so that the API can correctly track coupon usage for the originating transaction.|Required|62.0|
|`customerId`|String|The ID of either the contact, the account, or the loyalty program member who redeemed the coupon.|Required|62.0|

## Response Body for POST

[Coupon Usage](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-couponusage.md)

