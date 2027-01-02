---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 075a4ae89e93e687a20baf0101b849cd2f8689ed4862daf6cdaaa1d632f7293a
title: ConnectApi.FlexibleHierarchyStructurePaginationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-structure-pagination.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-structure-pagination.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95656af41b038846dab872b35cfb7434617e32ef3950e309d52071e4e07783e3
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyStructurePaginationRepresentation

Output representation of the pagination details of a page of the text outline of a flexible hierarchy.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`hasNext`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether more nodes are available beyond this page (`true`) or not (`false`). Each page returns up to 2,000 nodes in breadth-first order.|68.0|
|`nextOffset`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Value to specify in the `offset` parameter to get the next page. The value equals the number of nodes returned from the root across all pages so far. This property is returned only when `hasNext` is `true`.|68.0|
|`returnedNodes`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Number of nodes included in `structureOutline` on this page.|68.0|
|`totalNodes`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Total number of nodes in the flexible hierarchy, including the root.|68.0|
