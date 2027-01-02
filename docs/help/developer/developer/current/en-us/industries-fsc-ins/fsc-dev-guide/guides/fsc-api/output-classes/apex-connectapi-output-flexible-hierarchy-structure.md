---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e271cff1f8cded908f30e68c20445d31c3073fe33218cf5314ea149ba230fda3
title: ConnectApi.FlexibleHierarchyStructureRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-structure.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-structure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b060910f71d15d89106ce0c8578e0a4caed3ec67a5a3fd7070b3795e32e35080
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyStructureRepresentation

Output representation of the text outline of the nodes in a flexible hierarchy, in breadth-first order from the root.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`pagination`|[`ConnectApi.FlexibleHierarchyStructurePaginationRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-structure-pagination.md)|Pagination details of the breadth-first window of the outline.|68.0|
|`structureOutline`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Indented text outline of the hierarchy nodes on this page, in breadth-first order. Each line starts with the name of the node's reference record followed by its object name. Use this outline to answer questions about the structure of the hierarchy.|68.0|
