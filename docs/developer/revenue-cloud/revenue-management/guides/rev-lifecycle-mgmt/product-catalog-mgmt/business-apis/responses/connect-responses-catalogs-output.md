---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62d37d968c9f87489e6e75914af2a4f59c883a01dbb97f72455feaaded6f5c85
title: Catalogs Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-catalogs-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-catalogs-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e019c2aa3fe9c92dac26078fde112d532a043e8715c6216b5c59245ab8f3c391
products:
  - Revenue Cloud
---

# Catalogs Output

Output representation of the retrieved catalog result.

## JSON Example


```nolang
{
  "catalogs": [
    {
      "catalogType": "Sales",
      "code": "CAT009",
      "id": "0ZS1Q000000XbZAWA0",
      "name": "SmartBytes B2B Catalog",
      "numberOfCategories": 8
    }
  ],
  "correlationId": "0b7b6a30-895c-407a-91b3-e67482d339a3",
  "count": 1,
  "status": {
    "code": "200",
    "errors": [],
    "message": "Successfully fetched the catalog records."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`catalogs`|[Catalog Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-catalog-output.md)[]|List of the catalogs.|Small, 60.0|60.0|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 60.0|60.0|
|`count`|Integer|Total number of the catalog records retrieved after the query execution, wherein the `pageSize` property determines the number of records returned in every page.|Small, 60.0|60.0|
|`status`|[Status](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-status.md)|Status of the request.|Small, 60.0|60.0|

