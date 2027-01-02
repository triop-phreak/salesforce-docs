---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69050c5aab17223f91c9354c28a31bee72e4c6e7657d151a9ecf8afe136a06e5
title: Sort Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-sort.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-sort.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6824383cf3d67278cf870b4e386fc7d0d2ab0deff0360c7542152e0c25a1b17
products:
  - Revenue Cloud
---

# Sort Input

Input representation of the sort request.

**JSON Example**


```nolang
"sort":
{
"orders": 
[{
"property": "name", 
"direction": "asc"
}] 
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`orders`|[Order](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-order.md)[]|Details of the sort order.|Required if the `sort` property is specified.|60.0|

