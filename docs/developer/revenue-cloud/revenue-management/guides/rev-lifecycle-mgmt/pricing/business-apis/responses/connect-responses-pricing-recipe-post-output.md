---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ad7b38adc53db7d480053826afbe1e6e9f07c2ea0e3ec06d2e05d9a9e03865a
title: Pricing Recipe Post
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-recipe-post-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-recipe-post-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 025e63a6b8c55ca418a00e517bcb753e684b44c1e6739042b3ca9cf52bc79dba
products:
  - Revenue Cloud
---

# Pricing Recipe Post

Output representation of the pricing recipe after the API request.

## JSON Example


```nolang

{
isSuccess : true 
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Details from the pricing error response.|Small, 60.0|60.0|
|`isSuccess`|Boolean|Indicates whether the response was calculated successfully (`true`) or not (`false`).|Small, 60.0|60.0|

