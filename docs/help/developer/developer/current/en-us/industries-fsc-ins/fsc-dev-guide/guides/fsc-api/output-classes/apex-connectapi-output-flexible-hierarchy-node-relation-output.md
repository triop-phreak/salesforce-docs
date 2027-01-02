---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07380349656126d7e0edaaaefc73ec1a50a61a7a684af378a09487245c10b870
title: ConnectApi.FlexibleHierarchyNodeRelationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-node-relation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-relation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9793b750d7fcb46c72535154999d7c432883133732d5da6250caccddf2ccb58b
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyNodeRelationOutputRepresentation

Output representation of a parent-child relation between two nodes in a flexible hierarchy.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`id`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the flexible hierarchy node relation.|68.0|
|`predecessorId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the parent flexible hierarchy node.|68.0|
|`referenceRelation`|[`ConnectApi.FlexibleHierarchyReferenceEntityRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-reference-entity.md)|Details of the reference relation record, such as a junction object record, that the flexible hierarchy node relation points to.|68.0|
|`successorId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the child flexible hierarchy node.|68.0|
