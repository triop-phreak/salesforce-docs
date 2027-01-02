---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd0e8f22dfd7f1fae1a52395ee6b9ccd6005eec9bad5031d897c61ad87c5ce62
title: Flexible Hierarchy Structure Pagination Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-structure-pagination.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-structure-pagination.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acd3d37576ac4432542180bf69e96b4b5b28ed5186efaf9046e56e328b45e6f5
products:
  - Financial Services
---

# Flexible Hierarchy Structure Pagination Details

Output representation of the pagination details of a page of the text outline of a flexible hierarchy.

## JSON Example




```nolang
{
  "hasNext": true,
  "nextOffset": 2000,
  "returnedNodes": 2000,
  "totalNodes": 5400
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasNext`|Boolean|Indicates whether more nodes are available beyond this page (`true`) or not (`false`). Each page returns up to 2,000 nodes in breadth-first order.|Big, 68.0|68.0|
|`nextOffset`|Integer|Value to specify in the `offset` query parameter to get the next page. The value equals the number of nodes returned from the root across all pages so far. This property is returned only when `hasNext` is `true`.|Big, 68.0|68.0|
|`returnedNodes`|Integer|Number of nodes included in `structureOutline` on this page.|Big, 68.0|68.0|
|`totalNodes`|Integer|Total number of nodes in the flexible hierarchy, including the root.|Big, 68.0|68.0|
