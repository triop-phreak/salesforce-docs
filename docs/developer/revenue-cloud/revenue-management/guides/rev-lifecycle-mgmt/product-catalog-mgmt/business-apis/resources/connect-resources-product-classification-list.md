---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d8843fb0178c8895ef4763e5c89e654bae6a169de6d457523b7f4386257c821
title: Product Classification List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-product-classification-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-product-classification-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e0b038541b0abd6a2b916764dabec7e7f3f1867ab6efb7d5e94399e0e381916
products:
  - Revenue Cloud
---

# Product Classification List (POST)

Retrieve a list of product classification records. You can also search, filter, or sort the product classifications.

This API retrieves a paginated list of product classification records from the Product Catalog Management (PCM) or Enterprise Product Catalog (EPC) catalog system. You can search for product classifications by name, apply filters, and sort the results.

**Resource**


```nolang
/revenue/product-catalog-management/product-classifications/list
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/product-catalog-management/product-classifications/list
```

**Available Version:** 67.0

**HTTP Methods:** POST

**Note:** POST methods typically create an item, but for this resource POST is used to retrieve information.

**Request Body for POST**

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
|`filter`|[Criteria Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-criteria.md)|Criteria to filter the product classification records. The supported property is `name`. The supported operators are `eq`, `in`, or `contains`. If multiple criteria are specified, they're combined by using the `and` operator. Each criterion supports only the `property`, `operator`, and `value` fields.|Optional|67.0|
|`offset`|Integer|Number of records to skip. The default value is 0.|Optional|67.0|
|`pageSize`|Integer|Specifies the number of records per page. Valid values are 5, 10, 25, 50, and 100. If unspecified, the default value is 100.|Optional|67.0|
|`searchTerm`|String|String used to search for product classifications with the product classification name containing the search term.|Optional|67.0|
|`sort`|[Order Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-order.md)|Sort order for the product classifications. If unspecified, the default sort order is by name in ascending order.|Optional|67.0|

**Response Body for POST:** [Product Classification List Collection](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-product-classification-list-collection-output.md)

