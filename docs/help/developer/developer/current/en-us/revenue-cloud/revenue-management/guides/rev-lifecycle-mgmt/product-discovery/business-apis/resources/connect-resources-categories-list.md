---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfc09fc4cf13cd8752479a872ce50019081e400a51eeb825660ca57234f4e071
title: Categories List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/resources/connect-resources-categories-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-categories-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de9367e5692d86ac869b163f5c9f3bb4e5113aef2b4a7cae41c5187025a0925b
products:
  - Revenue Cloud
---

# Categories List (POST)

Get a list of categories and subcategories of a specified catalog. This API is a composite API for Product Discovery.

## Resource


```nolang
/connect/cpq/categories
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/categories
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
  "catalogId": "0ZSxx000000009hGAA",
  "userContext": {
      "accountId": "001xx0000000001AAA",
      "contactId": "003xx00000000D7AAI"
    }
}
```

This example shows a sample request to get a list of categories with eligible promotions.


```nolang
{
  "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
  "catalogId": "0ZSxx000000009hGAA",
  "userContext": {
    "accountId": "001xx0000000001AAA",
    "contactId": "003xx00000000D7AAI"
  },
  "usePromotions": true
}
```

## Response Body for POST

[CPQ Base List](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-cpq-base-list-output.md)

