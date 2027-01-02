---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45092e6d64c6e7aff9ea50922bae813daec8cdb7d4b43ba2a1a589b5e3166074
title: Catalog Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-catalog-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-catalog-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 594b7272bd0a376693f8bda0299956dba066ee61e8c07a3344f1494ffc58aae6
products:
  - Revenue Cloud
---

# Catalog Input

Input representation of the request to retrieve catalog records.

**JSON Example**

This example shows how to retrieve catalogs that contain `apple` in the catalog name.


```nolang
{
"pageSize": 100,
"offset": 0,
"language": "french",
"filter": {
"criteria": [
{
"property": "name",
"operator": "contains",
"value": "apple"
}
]
}
}
```

This example shows how to retrieve catalogs with `ServiceProcess` as the catalog type.


```nolang
{
"pageSize": 100,
"offset": 0,
"sort": {
  "orders": [
   {
   "property": "name",
   "direction": "desc"
   }
  ]
 },
"filter": {
"criteria": [
{
"property": "catalogType",
"operator": "eq",
"value": "ServiceProcess"
}
]
}
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|60.0|
|`filter`|[Filter](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-criteria.md)|Criteria to filter the records. Filters are applicable to the fields of the ProductCatalog object. The supported operators are `eq`, `in`, or `contains`. The supported properties are `name` and `catalogType`.|Optional|60.0|
|`language`|String|Custom language that you can specify to get translated data for the fields of an object that's enabled for translation. See [Translate Product and Product Category Data](https://help.salesforce.com/s/articleView?id=ind.product_catalog_translate_product2_and_productcategory_data.htm).|Optional|64.0|
|`offset`|Integer|Number of records to skip. The default value is 0.|Optional|60.0|
|`page​Size`|Integer|Number of records per page. Valid values are from 1 through 100. If unspecified, defaults to 100.|Optional|60.0|
|`sort`|[Sort](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-order.md)|Sort order of the catalog records. The supported operators are `asc` or `desc`.|Optional|60.0|

