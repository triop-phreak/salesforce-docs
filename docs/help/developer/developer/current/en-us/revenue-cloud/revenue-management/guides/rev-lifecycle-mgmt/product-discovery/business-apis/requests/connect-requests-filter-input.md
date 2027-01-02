---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa0c69373ef153ba7e1f6aed0eda889ae6f186c5726b546ba23e722c1eeb580e
title: Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-filter-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a25b04c17df0edebb04b9957874b1a6d648eddcd464bb112086c7d94aeeda14f
products:
  - Revenue Cloud
---

# Filter Input

Input representation of the request to filter records.

## JSON Example


```nolang
"filter":
 {"criteria":
 [ {
   "attributeType": "ProductStandard",
   "property": "name",
   "operator": "eq",
   "value": "iPhone"
 }]}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria`|[Filter Criteria Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-filter-criteria-input.md)[]|Filter criteria to filter the records.|Optional|60.0|

