---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5342e52a27fd9bc4bf5cf46e5d33878c56fc5f97aa7538b738666e942b18191
title: Rate Plan Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/business-apis/responses/connect-responses-rate-plan-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rate-plan-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6533194bce4b0c434f1266240f263aeaadd67b4601be8124b7c5f7cc91592850
products:
  - Revenue Cloud
---

# Rate Plan Response

Output representation of the details of a rate plan.

## JSON Example


```nolang
{
  "success": true,
  "executionId" : "a521d592-71c3-4db3-8048-r64504df1605",
  "error": {}
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Rating Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rating-error-response.md)[]|Error response for the API request, if any.|Small, 62.0|62.0|
|`executionId`|String|ID of the procedure execution record.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the request is successful (`true`) or not (`false`)|Small, 62.0|62.0|

