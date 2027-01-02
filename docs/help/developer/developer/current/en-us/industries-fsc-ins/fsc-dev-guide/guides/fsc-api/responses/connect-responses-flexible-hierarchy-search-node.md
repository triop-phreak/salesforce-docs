---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cd5462ccd17b0d59a24400a5ea9eabe086c2d3a0e85de6fc7df19e96aea6c8c
title: Flexible Hierarchy Search Node
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-search-node.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-search-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b956d334e9a91eb03302e2b629edcd192052b859388eec257d2a90fb473b679
products:
  - Financial Services
---

# Flexible Hierarchy Search Node

Output representation of a node that's returned by a flexible hierarchy search or a snapshot search.

## JSON Example


```nolang
{
  "nodeId": "1aXxx0000004N03EAM",
  "referenceRecord": {
    "id": "001xx000004TmiQAAS",
    "name": "Acme Corporation",
    "type": "Account"
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`nodeId`|String|ID of the flexible hierarchy node that's returned in the response.|Big, 68.0|68.0|
|`referenceRecord`|[Flexible Hierarchy Search Reference Record](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-search-reference-record.md)|Details of the reference record referred by the flexible hierarchy node.|Big, 68.0|68.0|

