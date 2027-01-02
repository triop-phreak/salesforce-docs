---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5832d7e819dadea8d96d369ac4a8ce94f09f5e141e9b819de55528582fb13fb7
title: ConnectApi.FlexibleHierarchySearchRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-search.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5661e12f39efc1f5ebc837b8e91d59881b2ff50211400892ce3f1441db4cd059
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchySearchRepresentation

Output representation of the flexible hierarchy nodes or snapshot nodes that match the search text, along with the status of the request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`matchingNodes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchySearchNodeRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-search-node.md)>|Nodes that match the search text. Each node includes its ID and its reference record.|68.0|
|`responseStatus`|[`ConnectApi.FlexibleHierarchyStatusRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-status.md)|Status code and message for the request.|68.0|
