---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87538d189c187a87a83b6adb2f92dae59ad6f710da6bf9f5a50a4967b7f88120
title: Coupon Usage Decrease (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-coupon-usage-decrease.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-coupon-usage-decrease.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fc2b6727794e8957b858f2ef4168e9a335cc3d0332acaf0292ccdfda4ff2b1b
products:
  - Marketing
---

# Coupon Usage Decrease (POST)

Decrease the usage count of a list of coupons.

## Resource


```nolang
/global-promotions-management/coupons/usage-decrease
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/coupons/usage-decrease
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

