---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 769f2b8af552b7ad01c310f9c6fe76f59c01d8fdbd9b9a47130937a2f859ea13
title: ConnectApi.FlexibleHierarchyAddNodesInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/input-classes/apex-connectapi-input-flexible-hierarchy-add-nodes.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-add-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17305cb32ecb4e6912536a6e85c6ec3dd852ea52251b51f405ac369862efe485
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyAddNodesInputRepresentation

Input representation to add nodes and relations to a flexible hierarchy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`nodes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyNodeInputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-node.md)>|List of nodes to add. Each node represents a new node in the hierarchy and links it to an underlying Salesforce record.|Required|68.0|
|`relations`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyRelationInputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-relation.md)>|List of relations to add. Each relation defines a new parent-child link that connects a new node from the `nodes` list to an existing parent node.|Required|68.0|
