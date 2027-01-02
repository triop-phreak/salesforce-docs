---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bef7cbeb7ef8de37c655a49f1a2a232494f7a579302584659876deee8df74fc7
title: Flexible Hierarchy Summary Rollup Pagination Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-summary-rollup-details-pagination.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-summary-rollup-details-pagination.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e8b85a095213108bad34067dfc42dcff5763a6ee5cde0cc11bb2311ac5150a2
products:
  - Financial Services
---

# Flexible Hierarchy Summary Rollup Pagination Details

Output representation of the pagination details of a page of summary rollup records in a flexible hierarchy.

## JSON Example




```nolang
{
  "hasNext": true,
  "nextOffset": 2000,
  "returnedRecords": 1850,
  "totalRecords": 20000
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasNext`|Boolean|Indicates whether more nodes are available beyond this page (`true`) or not (`false`). Each page walks up to 2,000 nodes in breadth-first order.|Big, 68.0|68.0|
|`nextOffset`|Integer|Value to specify in the `offset` query parameter to get the next page. The value equals the number of nodes walked from the root so far. This property is returned only when `hasNext` is `true`.|Big, 68.0|68.0|
|`returnedRecords`|Integer|Number of summary rollup records returned on this page.|Big, 68.0|68.0|
|`totalRecords`|Integer|Total number of nodes in the flexible hierarchy. Pagination walks these nodes in breadth-first order.|Big, 68.0|68.0|
