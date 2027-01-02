---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29096ef356b77dd81e3ac90e026fecda19f19b54f4e54b271a33ef4adc7c9c0f
title: Catalog List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-catalog-list-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-catalog-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1d66c75a91cf0d335095eef733cbcd2c26bfbaf5fc79fffe29a223b2aa77776
products:
  - Revenue Cloud
---

# Catalog List Input

Input representation of the request to get a list of catalogs.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique identifier value that’s attached to the requests and messages, and accepts references to a particular transaction or event chain.|Optional|60.0|
|`limit`|Integer|Number of items to include in the response.|Optional|60.0|
|`offset`|Integer|Offset size from which to get the catalog count.|Optional|60.0|
|`order​By`|String[]|Sort order for the catalogs.|Optional|60.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-user-context-input.md)|User context details. For example, account ID or contact ID.|Optional|60.0|

