---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dd2ce9df0a73f631b1323b5e047d054c077eb2e778119d8ae6539a3e325baaa
title: Promotions Creation (POST, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-unified-promotions.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-unified-promotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8885895c4e19de253afbe4e9d14247c5ede573438e174ceea42bf3562a05b14a
products:
  - Marketing
---

# Promotions Creation (POST, PUT)

Create a promotion based on the provided promotion limits and eligibility conditions.

## Resource


```nolang
/global-promotions-management/promotions
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/promotions
```

## Available Version

64.0

## HTTP Methods

POST PUT

## Response Body for GET

[Promotion](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-promotion-output.md)

## Request Body for POST

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`promotionDetails`|[Unified Promotions Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-unified-promotions-input.md)[]|Configuration of the promotion|Required|64.0|
|`rules`|[Unified Promotion Template Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-unified-promotion-template-input.md)[]|List of rules that are configured for a promotion.|Required|64.0|

## Response Body for POST

[Promotion](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-promotion-output.md)

## Request Body for PUT

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`promotionDetails`|[Unified Promotions Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-unified-promotions-input.md)[]|Configuration of the promotion|Required|64.0|
|`rules`|[Unified Promotion Template Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-unified-promotion-template-input.md)[]|List of rules that are configured for a promotion.|Required|64.0|

## Response Body for PUT

[Promotion](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-promotion-output.md)

