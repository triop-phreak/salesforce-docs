---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bfc9c17850e6d72d5806c51eaea64211d9c4493dc8deb68499662d1e3a8885b
title: Product Classification List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-product-classification-list-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-product-classification-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c3235486d7d505959844f42e35e82a4e9ce2e855d0bb9716705cbb2ee658d8d
products:
  - Revenue Cloud
---

# Product Classification List Input

Input representation of the request to retrieve a list of product classification records.

**JSON Example**


```nolang
{
  "catalogSystem": "pcm",
  "searchTerm": "Mobile",
  "filter": {
    "criteria": [
      {
        "property": "name",
        "operator": "contains",
        "value": "Mobile"
      }
    ]
  },
  "sort": {
    "orders": [
      {
        "property": "name",
        "direction": "asc"
      }
    ]
  },
  "pageSize": 25,
  "offset": 0
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`catalogSystem`|String|Name of the catalog system. Valid values are `pcm`—Product Catalog Management or `epc`—Enterprise Product Catalog. If unspecified, the default catalog system is `pcm`.|Optional|67.0|
|`filter`|[Criteria Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-criteria.md)|Criteria to filter the product classification records. The supported property is `name`. The supported operators are `eq`, `in`, or `contains`. If multiple criteria are specified, they're combined by using the `and` operator. Each criterion supports only the `property`, `operator`, and `value` fields.|Optional|67.0|
|`offset`|Integer|Number of records to skip. The default value is 0.|Optional|67.0|
|`pageSize`|Integer|Specifies the number of records per page. Valid values are 5, 10, 25, 50, and 100. If unspecified, the default value is 100.|Optional|67.0|
|`searchTerm`|String|String used to search for product classifications with the product classification name containing the search term.|Optional|67.0|
|`sort`|[Order Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-order.md)|Sort order for the product classifications. If unspecified, the default sort order is by name in ascending order.|Optional|67.0|

