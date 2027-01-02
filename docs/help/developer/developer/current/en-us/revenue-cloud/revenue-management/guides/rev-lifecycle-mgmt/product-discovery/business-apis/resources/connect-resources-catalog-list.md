---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92f2bda86d3a4f721ddd23ecc67f88e4ac993f8bb9abd7c7b7588c26c00585e5
title: Catalog List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/resources/connect-resources-catalog-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-catalog-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f55ed289599742a37e1ab633a4182356d794960f481e74d6d56f78265a2c873
products:
  - Revenue Cloud
---

# Catalog List (POST)

Get a paginated list of catalogs. This API is a composite API for Product Discovery.

## Resource


```nolang
/connect/cpq/catalogs
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/catalogs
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
    "limit": 10,
    "offset": 0,
    "orderBy": [
        "name:asc",
        "id:desc"
    ],
    "userContext": {
        "accountId": "001xx0000000001AAA",
        "contactId": "003xx00000000D7AAI"
    }
    }
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique identifier value that’s attached to the requests and messages, and accepts references to a particular transaction or event chain.|Optional|60.0|
|`limit`|Integer|Number of items to include in the response.|Optional|60.0|
|`offset`|Integer|Offset size from which to get the catalog count.|Optional|60.0|
|`order​By`|String[]|Sort order for the catalogs.|Optional|60.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-user-context-input.md)|User context details. For example, account ID or contact ID.|Optional|60.0|

## Response Body for POST

[CPQ Base List](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-cpq-base-list-output.md)

