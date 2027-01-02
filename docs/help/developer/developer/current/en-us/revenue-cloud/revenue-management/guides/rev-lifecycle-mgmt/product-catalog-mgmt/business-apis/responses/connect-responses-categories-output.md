---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b90feec81034967fa9326a7a58226a2b514744000f3e9c2ca3e56917f09a57c
title: Categories Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-categories-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-categories-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b613e75f52318350939e0d1fd85329398aee977293ac96bfaede701acdf0ea2
products:
  - Revenue Cloud
---

# Categories Output

Output representation of the retrieved categories result.

## JSON Example


```nolang
{
  "categories": [
    {
      "catalogId": "0ZS1Q000000XbZAWA0",
      "code": "B2B Category",
      "description": "Products Category",
      "hasSubCategories": true,
      "id": "0ZG1Q000000XbVGWA0",
      "name": "Unified Computing",
      "numberOfProducts": 2,
      "parentCategoryId": "0ZGT100000000qlOAA",
      "sortOrder": 2,
      "subCategories": [],
      "isNavigational: false
    }
  ],
  "correlationId": "30230973-0a09-405e-b148-f085bb6dd66e",
  "status": {
    "code": "200",
    "errors": [],
    "message": "Successfully fetched the category records."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`categories`|[Category Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-category-output.md)[]|List of the retrieved categories.|Small, 60.0|60.0|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 60.0|60.0|
|`status`|[Status](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-status.md)|Status of the request.|Small, 60.0|60.0|

