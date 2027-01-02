---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 936779d52f948100d0a407c8882744bea580b46ca7f775d0b36158ad3b972cef
title: Related Object Filters Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-related-object-filters-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-related-object-filters-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d09f91cd59e4143e4c378f663725ab36c29c2e59faa98baea1641120e652bce
products:
  - Revenue Cloud
---

# Related Object Filters Input

Input representation of the request to filter related objects.

**JSON Example**


```nolang
"relatedObjectFilters": 
[{
   "criteria": [
    {
    "property": "IsCommercial",
    "operator": "eq",
    "value": true
    }
  ],
   "objectName": "ProductSpecificationRecType"
 }]
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria`|[Criteria](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-criteria.md)[]|Criteria to filter the related objects.|Required if the `relatedObjectFilters` property is specified.|60.0|
|`objectName`|String|API name of the object that’s related to the main object.|Required if the `relatedObjectFilters` property is specified.|60.0|

