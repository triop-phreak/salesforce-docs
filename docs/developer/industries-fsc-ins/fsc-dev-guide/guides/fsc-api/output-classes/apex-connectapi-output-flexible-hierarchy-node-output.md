---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb4be3a0fd3fb98c33853c062e124734a94512758ca23066c165c9d1d5bfce72
title: ConnectApi.FlexibleHierarchyNodeOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-node-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecdf1208d922431630be5a8b71b45be3d00dbbfa964694e26d7adfe8a1778568
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyNodeOutputRepresentation

Output representation of a node in a flexible hierarchy, including its reference record, rollup summaries, and child count.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`extensionEntityFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.EntityFieldRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-entity-field.md)>|Fields from the extension entity of the flexible hierarchy node.|68.0|
|`id`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the flexible hierarchy node.|68.0|
|`referenceRecord`|[`ConnectApi.FlexibleHierarchyReferenceEntityRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-reference-entity.md)|Details of the reference record that the flexible hierarchy node points to.|68.0|
|`role`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Role of the flexible hierarchy node.|68.0|
|`summaries`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyNodeSummaryRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-summary.md)>|Rollup summaries for the node. This list is empty when no summaries are configured.|68.0|
|`totalChildrenCount`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Total number of children of the node.|68.0|
