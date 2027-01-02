---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94ca543ed81a5e841b40873f0b7cdd27c06626cddbc4ef993469c3868dc2744f
title: Promotion Eligible Channel Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-promotion-eligible-channel-inpu.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-eligible-channel-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a46a2e7a63c4b3100bac729faa5d8de69fd16b82b17019cc0d78e0a93aa29f3e
products:
  - Marketing
---

# Promotion Eligible Channel Input

Input representation details of the channel eligible for the promotion.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`channel`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the channel eligible for the promotion. This field takes the IDs or names of `EngagementChannelType` configured in your org. Possible names for the online channel type are `App`, `Mobile`, or `Web`. Possible names for the social channel type are `Facebook`, `Instagram`, `Twitter`, or `WhatsApp`.|Optional|60.0|
|`channelType`|String|Type of the channel eligible for the promotion. Possible values are `Offline`, `Online`, or `Social`.|Optional|60.0|
|`retail​LocationGroup`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the retail location group eligible for the promotion. This field is valid only for the offline channel type.|Optional|60.0|
|`store`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the retail store eligible for the promotion. This field is valid only for the offline channel type.|Optional|60.0|

