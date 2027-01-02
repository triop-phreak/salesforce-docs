---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adf81d889596544e490d18a391530c6f64a52e42faa9cb1ea21514688fff8819
title: ConnectApi.FlexibleHierarchySearchNodeRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-search-node.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-search-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697edc8c6e906c9e7a91c0b2e8ae07971c68cc555ff74df0c04dfadadc386231
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchySearchNodeRepresentation

Output representation of a node that’s returned by a flexible hierarchy search or a snapshot search.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`nodeId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the flexible hierarchy node that’s returned in the response.|68.0|
|`referenceRecord`|[`ConnectApi.FlexibleHierarchySearchReferenceRecordRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-search-reference-record.md)|Details of the reference record referred by the flexible hierarchy node.|68.0|
