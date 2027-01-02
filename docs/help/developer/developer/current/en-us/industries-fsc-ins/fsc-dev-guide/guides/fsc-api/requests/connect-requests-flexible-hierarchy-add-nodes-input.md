---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca80857d7a2c7a09d49f34fed493dd9c1712e3430991b131156200810cf361f4
title: Flexible Hierarchy Add Nodes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-add-nodes-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-add-nodes-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21a2143432d367bf8bc0854bb9f360a180fb6621c8d58992b5a83e228a8d8ebe
products:
  - Financial Services
---

# Flexible Hierarchy Add Nodes Input

Input representation to add nodes and relations to a flexible hierarchy.

## JSON Example




```nolang
{
  "nodes": [
    {
      "referenceRecordId": "001xx000003GZ12AAG",
      "referenceRecordObject": "Account",
      "nodeRole": "Subsidiary"
    }
  ],
  "relations": [
    {
      "predecessorId": "001xx000003GZ10AAG",
      "successorId": "001xx000003GZ12AAG"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nodes`|[Flexible Hierarchy Node Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-node-input.md)[]|List of nodes to add. Each node represents a new node in the hierarchy and links it to an underlying Salesforce record.|Required|68.0|
|`relations`|[Flexible Hierarchy Relation Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-relation-input.md)[]|List of relations to add. Each relation defines a new parent-child link that connects a new node from the `nodes` list to an existing parent node.|Required|68.0|
