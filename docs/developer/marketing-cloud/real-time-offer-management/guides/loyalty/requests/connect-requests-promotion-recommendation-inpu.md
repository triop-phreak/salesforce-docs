---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 448b361f0247f1e1a714015024a307521dbf605c1fc932bfbe49ef514f8ae055
title: Promotion Recommendation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-promotion-recommendation-inpu.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-recommendation-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60a833a56929b3040cd84111171f96e3ac968cd1e5d3d265789e744ff929969d
products:
  - Marketing
---

# Promotion Recommendation Input

The input representation to retrieve the recommended promotion.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`dataspace`|String|The data space that defines the boundary of a personalization context. This API currently only works with your Data Cloud instance's default data space.|Required|64.0|
|`eligible​Channel`|[Channel Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-channel-inpu.md)|The details of a channel for which to retrieve eligible promotions.|Optional|64.0|
|`individual​Id`|String|The ID of the of the individual for whom to retrieve recommended promotions. Optional if membership number or loyalty program member ID is provided.|Optional if membership number or loyalty program member ID is provided.|64.0|
|`loyalty​ProgramId`|String|The loyalty program that the loyalty program member belongs to. The loyalty program ID is required when membership number is specified.|Required when membership number is specified.|64.0|
|`loyalty​Program​MemberId`|String|The ID of the of the loyalty program member for whom to retrieve recommended promotions. Optional if membership number or contact ID is provided.|Optional if membership number or contact ID is provided.|64.0|
|`membership​Number`|String|The membership number of the loyalty program member for whom to retrieve recommended promotions.|Optional|64.0|
|`personalization​Point`|String|The API name of the personalization point. A personalization point is a connection between data, profile data, personalization type, and schema, used to deliver personalized content to customers.|Required|64.0|

