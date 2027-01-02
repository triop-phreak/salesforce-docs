---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d2b2ef661c548c3ec6852eadccde40611ec943356c5e8d8f10359c13b7d8e9f
title: Flexible Hierarchy Node Relation Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-node-relation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-relation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e90bbee5b5723046f3b4aad68788f9fb21f1137ec3a614877e9f17cbbb59913
products:
  - Financial Services
---

# Flexible Hierarchy Node Relation Details

Output representation of a parent-child relation between two nodes in a flexible hierarchy.

## JSON Example




```nolang
{
  "id": "1aYxx0000004R04EAM",
  "predecessorId": "1aXxx0000004N02EAM",
  "successorId": "1aXxx0000004N05EAM",
  "referenceRelation": {
    "entityType": "AccountContactRelation",
    "fields": [
      {
        "fieldName": "Roles",
        "fieldValue": "Decision Maker"
      }
    ]
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the flexible hierarchy node relation.|Big, 68.0|68.0|
|`predecessorId`|String|ID of the parent flexible hierarchy node.|Big, 68.0|68.0|
|`referenceRelation`|[Flexible Hierarchy Reference Entity Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-reference-entity.md)|Details of the reference relation record, such as a junction object record, that the flexible hierarchy node relation points to.|Big, 68.0|68.0|
|`successorId`|String|ID of the child flexible hierarchy node.|Big, 68.0|68.0|
