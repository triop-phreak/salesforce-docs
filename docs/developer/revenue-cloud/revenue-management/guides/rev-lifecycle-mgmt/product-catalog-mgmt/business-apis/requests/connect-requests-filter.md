---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2754b29e7db0ba52ce2bc2ef69d9c8c68f1b4f18261e948f1aeb40a67e52bbb
title: Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-filter.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a2d066ce31199e31b8ebc588361f5b8d1c621dfe6a7853ef778af541b41dd7c
products:
  - Revenue Cloud
---

# Filter Input

Input representation of the filter request.

**JSON Example**


```nolang

"filter": 
{
"criteria": [ {  
"property": "name",   
"operator": "eq",   
"value": "iPhone"
},
{
"criteriaType": "CustomWhereCondition",
"value": "(effectiveenddate = null OR effectiveenddate >= 2024-06-25)"
}
]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria`|[Criteria](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-criteria.md)[]|Details of the filter criteria.|Required if the `filter` property is specified.|60.0|

