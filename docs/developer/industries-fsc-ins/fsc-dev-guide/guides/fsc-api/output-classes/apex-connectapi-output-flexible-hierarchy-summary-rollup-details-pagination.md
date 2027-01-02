---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb1ca727c2a2dc3a7ae582aa81922b491b3a7de9a41f21ec32a7ce5845c1ac8f
title: ConnectApi.FlexibleHierarchySummaryRollupDetailsPaginationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-summary-rollup-details-pagination.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-summary-rollup-details-pagination.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c736369e34fda1b1fef5a802fb5f120c9e6c74c67309fc9ac6e944ff26d7de
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchySummaryRollupDetailsPaginationRepresentation

Output representation of the pagination details of a page of summary rollup records in a flexible hierarchy.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`hasNext`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether more nodes are available beyond this page (`true`) or not (`false`). Each page walks up to 2,000 nodes in breadth-first order.|68.0|
|`nextOffset`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Value to specify in the `offset` parameter to get the next page. The value equals the number of nodes walked from the root so far. This property is returned only when `hasNext` is `true`.|68.0|
|`returnedRecords`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Number of summary rollup records returned on this page.|68.0|
|`totalRecords`|[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)|Total number of nodes in the flexible hierarchy. Pagination walks these nodes in breadth-first order.|68.0|
