---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b46a67e776fb7a81477a9822cc711340eafd4cb0b72b57bb59c182aaf7899e57
title: Promotion Eligible Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-eligible-channel-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-eligible-channel-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbb78d35e4588eedbe7625988de7c953d1db91c8d16b83c982ee015bc5142d1f
products:
  - Marketing
---

# Promotion Eligible Channel

Output representation of the eligible channel for a promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`channel`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|ID or name of the channel eligible for the promotion. Possible names for the online channel type are `App`, `Mobile`, or `Web`. Possible names for the social channel type are `Facebook`, `Instagram`, `Twitter`, or `WhatsApp`.|Small, 60.0|60.0|
|`channelType`|String|Type of the channel eligible for the promotion. Possible values are `Offline`, `Online`, or `Social`.|Small, 60.0|60.0|
|`retail​LocationGroup`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|ID or name of the retail location group eligible for the promotion. This field is applicable only for the offline channel type.|Small, 60.0|60.0|
|`store`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|ID or name of the retail store eligible for the promotion. This field is applicable only for the offline channel type.|Small, 60.0|60.0|

