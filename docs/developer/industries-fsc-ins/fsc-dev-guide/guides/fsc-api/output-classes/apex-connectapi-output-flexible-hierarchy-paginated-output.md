---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f452a6630451a22ca60326ab37d8bc671b180770eb22f37572b681fcf1655e
title: ConnectApi.FlexibleHierarchyPaginatedOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-paginated-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-paginated-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9eeda1dc4ef9fb61fdc265e3bad2ea7779c93f314bc4cb50457956fba5ca3d05
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyPaginatedOutputRepresentation

Pagination details for a page of child nodes in a flexible hierarchy response.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`hasNext`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the context node has more child nodes that aren't included in the response (`true`) or not (`false`).|66.0|
|`offset`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Number of child nodes skipped before returning the node details in this response.|66.0|
|`pageSize`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Maximum number of child nodes returned on a page.|66.0|
|`totalChildNodes`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Total number of child nodes that belong to the context node.|66.0|
