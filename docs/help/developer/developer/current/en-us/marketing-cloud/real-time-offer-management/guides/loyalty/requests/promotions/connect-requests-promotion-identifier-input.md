---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 462aad06af060971e66ab67c57a45eb848b2d6cf179b6b569d379ee55f5e6393
title: Promotion Identifier Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/promotions/connect-requests-promotion-identifier-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-identifier-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87bb9d83fe6ae5fac76d3bf3e02f08d72a6641bdbc31a0c3cc5456f4f4ad3c6b
products:
  - Marketing
---

# Promotion Identifier Input

Details of the promotion in which the customer is enrolled.

## JSON example


```nolang
{
  "id": "0cDxx0000004ABC",
  "code": "PROMO-1001"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`code`|String|Unique code of the promotion.|Either `id` or `code`|67.0|
|`id`|String|ID of the promotion to enroll the account in.|Either `id` or `code`|67.0|

