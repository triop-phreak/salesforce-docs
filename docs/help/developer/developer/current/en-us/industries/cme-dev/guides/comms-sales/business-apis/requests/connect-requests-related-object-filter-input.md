---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 339db077b9e5369a602fc13958ec56a39430a96399953a1922782340cf88cdfb
title: Related Object Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-related-object-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-related-object-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46e5c4fd72b89458f15c1e441e90bca5424796fd8d595a9684f36eac61c7608f
products:
  - Industry Solutions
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
|`criteria`|[Filter Criteria Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-filter-criteria-input.md)[]|Criteria to filter the related objects.|Required if the `relatedObjectFilters` property is specified.|60.0|
|`object​Name`|String|Name of the object that’s related to the main object.|Required if the `relatedObjectFilters` property is specified.|60.0|

