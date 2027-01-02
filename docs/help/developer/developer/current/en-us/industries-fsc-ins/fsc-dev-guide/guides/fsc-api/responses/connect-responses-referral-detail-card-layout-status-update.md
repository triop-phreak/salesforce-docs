---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f28d97d6b0f5864f3efe3f9ef477838623266a582e40be16977d9c6dec7c7c8
title: Referral Detail Card Layout Status Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-card-layout-status-update.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout-status-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697339b199f601a859b107bcce611f81b6775c5e4f58f6cd80e5d3428bee107a
products:
  - Financial Services
---

# Referral Detail Card Layout Status Update

Output representation of the API response for activating or deactivating a referral detail card layout.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 200,
  "layoutId": "a0X5g000000ABcD",
  "isActive": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 68.0|68.0|
|`httpStatusCode`|Integer|HTTP status code that the API returns.|Big, 68.0|68.0|
|`layoutId`|String|ID of the referral card layout record.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the card layout is activated (`true`) or deactivated (`false`).|Big, 68.0|68.0|
