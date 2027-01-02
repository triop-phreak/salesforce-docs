---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21a7a25eb1638e476f62ece063c6561f039c339aa3e559fb78b88893b234e1e2
title: Flexible Hierarchy Delete Nodes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-delete-flexible-hierarchy-nodes-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-delete-flexible-hierarchy-nodes-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f51489e29fdca9113bac8bfeb3c8b7f918437c6295dbd2dde2ba51f2d11329b7
products:
  - Financial Services
---

# Flexible Hierarchy Delete Nodes Input

Input representation of the nodes to delete from a flexible hierarchy.

## JSON Example




```nolang
{
  "nodeIds": [
    "1aXxx0000004N05EAM",
    "1aXxx0000004N06EAM"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nodeIds`|String[]|IDs of the flexible hierarchy nodes to delete.|Required|68.0|
