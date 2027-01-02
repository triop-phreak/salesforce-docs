---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8351652e868f8557567e6c0ec932c30f931f0a5ceed36edffc86ce6b9e7d3f6
title: Related Object Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-related-object-filter-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-related-object-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48736b385cd215dfdc520c88a12c6a3c109b7547ff622cde3e3e31ef0659a52a
products:
  - Revenue Cloud
---

# Related Object Filter Input

Input representation of the request to filter records of a related object.

## JSON Example


```nolang
"relatedObjectFilters":
 [
    {
      "objectName": "ProductSpecificationRecType",
      "criteria":
 [{
      "property": "IsCommercial",
      "operator": "eq",
      "value": true
   }]
  }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria`|[Filter Criteria Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-filter-criteria-input.md)[]|Criteria to filter the related objects.|Required if the `relatedObjectFilters` property is specified.|60.0|
|`object​Name`|String|Name of the object that’s related to the main object.|Required if the `relatedObjectFilters` property is specified.|60.0|

