---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1c4c9f2380f2a0e41bf689266d80e31b001e8b8be6142b20c7c04e42324ade0
title: Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25ee083c2058e68b2d6d957743a258fc809d36aef7dd50baa83c2ccb61c8585e
products:
  - Industry Solutions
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
|`criteria`|[Filter Criteria Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-filter-criteria-input.md)[]|Filter criteria to filter the records.|Optional|60.0|

