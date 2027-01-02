---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad3b8d9b9b6456a5c6369fd615a48bc477ca8f0dcd9c9114ea9f674de0390aef
title: Coupon Usage Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-coupon-usage-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-coupon-usage-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 111b0540e61d12eb23d1d973e7bbda82578dee6870d1b6bffb63d20699d2acdb
products:
  - Marketing
---

# Coupon Usage Input

Input representation of coupon usage.

## JSON example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`couponCodeList`|List\<String>|The codes of the list of coupons for which the usage must be increased or decreased.|Required|62.0|
|`activity​DateTime`|DateTime|The date and time at which the customer redeemed the coupon.|Required|62.0|
|`external​Transaction​Number`|String|The externally generated unique identifier of cart for which the customer redeemed the coupon. This ID must be the same in both the decrease and increase usage APIs so that the API can correctly track coupon usage for the originating transaction.|Required|62.0|
|`customerId`|String|The ID of either the contact, the account, or the loyalty program member who redeemed the coupon.|Required|62.0|

