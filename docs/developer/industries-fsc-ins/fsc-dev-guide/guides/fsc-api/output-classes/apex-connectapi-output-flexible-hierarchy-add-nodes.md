---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 713eafd0be20b5f0ec880742cf266534fada76ae764657a21412ee5c6fee9e6f
title: ConnectApi.FlexibleHierarchyAddNodesRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-add-nodes.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-add-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d906b6dcced42c9f9468b12683eab253190d96d1c1d1a3cb4fb29f8490069880
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyAddNodesRepresentation

Output representation of the result of adding nodes and relations to a flexible hierarchy.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`nodesAdded`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyAddedNodeRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-added-node.md)>|List of flexible hierarchy nodes that are created.|68.0|
|`relationsAdded`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyAddedRelationOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-added-relation-output.md)>|List of flexible hierarchy node relations that are created.|68.0|
|`responseStatus`|[`ConnectApi.FlexibleHierarchyStatusRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-status.md)|HTTP status code and a success or error message for the operation.|68.0|
