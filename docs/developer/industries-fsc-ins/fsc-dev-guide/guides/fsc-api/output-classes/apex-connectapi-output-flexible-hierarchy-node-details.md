---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b04f5c233f169d2d9763374bcc7e3a82d4207acc8488ba20b1b7cd8ce5bdfc7c
title: ConnectApi.FlexibleHierarchyNodeDetailsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-node-details.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 519e92adde6150a3dd6b4ddcec8390754ffd7e756ce49f1d80a8946978e99f3b
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyNodeDetailsRepresentation

Output representation of a flexible hierarchy node, including its child nodes, ancestor nodes, the relations between them, and the hierarchy configuration.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`ancestorNodes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyNodeOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-output.md)>|Details of the ancestor nodes in the path from the root node to the context node.|68.0|
|`ancestorRelations`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyNodeRelationOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-relation-output.md)>|Details of the relations between the ancestor nodes in the path from the root node to the context node.|68.0|
|`childNodes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyNodeOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-output.md)>|Details of the child nodes of the context node on the current page.|68.0|
|`childRelations`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyNodeRelationOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-relation-output.md)>|Details of the relations between the context node and its child nodes on the current page.|68.0|
|`contextNode`|[`ConnectApi.FlexibleHierarchyNodeOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-output.md)|Details of the context node. This node is the node specified in the `nodeId` parameter, or the root node if `nodeId` is null.|68.0|
|`hierarchyConfiguration`|[`ConnectApi.FlexibleHierarchyConfigurationOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-output.md)|Configuration of the flexible hierarchy, such as the fields to display for each entity, based on the `context` parameter.|68.0|
|`pagination`|[`ConnectApi.FlexibleHierarchyPaginatedOutputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-paginated-output.md)|Pagination details of the child nodes on the current page.|68.0|
|`pathToRoot`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|Path from the root node to the context node. Each item is one full path, with node IDs joined by `/`, in the format `RootNodeId/.../ParentNodeId/ContextNodeId`.|68.0|
