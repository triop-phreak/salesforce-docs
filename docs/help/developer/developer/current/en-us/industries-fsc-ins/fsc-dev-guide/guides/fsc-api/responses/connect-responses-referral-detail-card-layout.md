---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bd75d6ddf74954eb7e953f1f32886ec25ddaf441449f241f25568a688a6ee41
title: Referral Detail Card Layout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-card-layout.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61ff970ed40eed8cbd8ef71a532157bcb163a195acacfff7ac65970fb8854aed
products:
  - Financial Services
---

# Referral Detail Card Layout

Output representation of the details after a referral card layout is created or updated. The response includes the ID of the saved layout, the HTTP status, and a human-readable status message.

## JSON Example


```nolang
{
  "isSuccess": true,
  "message": "Detail card layout created successfully",
  "httpStatusCode": 201,
  "layoutId": "a0X5g000000ABcD"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the layout is created or updated successfully (`true`) or not (`false`).|Big, 68.0|68.0|
|`message`|String|Message that describes the result of the operation.|Big, 68.0|68.0|
|`httpStatusCode`|Integer|HTTP status code that the API returns.|Big, 68.0|68.0|
|`layoutId`|String|ID of the card layout that's created or updated.|Big, 68.0|68.0|
