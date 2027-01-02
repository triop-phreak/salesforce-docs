---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 121dd49e63ec82923eb49decd975090b8c5074460e02b15d3f07a8e753995ed2
title: Flexible Hierarchy Record Search Record Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-record-search-record.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-record-search-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 436903cfac7e4de190b2e5410a444ac8f9f4fc60fc58e12a51cf85c9133e3d53
products:
  - Financial Services
---

# Flexible Hierarchy Record Search Record Details

Output representation of a single org record that matches the record search criteria and that you can add as a node to a flexible hierarchy.

## JSON Example


```nolang
{
  "id": "001xx000003GZ39AAG",
  "name": "Acme Corporation",
  "type": "Account"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the matching record.|Big, 68.0|68.0|
|`name`|String|Name of the matching record.|Big, 68.0|68.0|
|`type`|String|API name of the object that the matching record belongs to.|Big, 68.0|68.0|

