---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7385a52af01f9a0b04d43d0bcf458a709f8eae84017f8be875bfa7e9202e7b0
title: Referral Detail Card Layout Delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-card-layout-delete.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8d4f92d575c237784ed94df6d3ec4a2baf03fdf3405353e4241269fb0bfdf3c
products:
  - Financial Services
---

# Referral Detail Card Layout Delete

Response for successful deletion of a referral detail card layout.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 200,
  "message": "Detail card layout and related configuration deleted successfully.",
  "deletedLayoutId": "a0X5g000000ABcD"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the layout is deleted successfully (`true`) or not (`false`).|Big, 68.0|68.0|
|`httpStatusCode`|Integer|HTTP status code that the API returns.|Big, 68.0|68.0|
|`message`|String|Message that describes the result of the operation.|Big, 68.0|68.0|
|`deletedLayoutId`|String|ID of the card layout that's deleted.|Big, 68.0|68.0|
