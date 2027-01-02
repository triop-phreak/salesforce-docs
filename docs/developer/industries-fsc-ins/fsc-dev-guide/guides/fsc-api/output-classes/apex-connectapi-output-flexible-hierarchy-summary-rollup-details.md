---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba79fcc159c045f2218da7a0f2030de682585be80427bcf392da195b5860f3a3
title: ConnectApi.FlexibleHierarchySummaryRollupDetailsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-summary-rollup-details.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-summary-rollup-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98fa40201393159d3ec22219bae3ec1abf44306c069ea9d94c4c260da6bef407
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchySummaryRollupDetailsRepresentation

Output representation of the paginated summary rollup records for a flexible hierarchy and a rollup type.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`metricDescription`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Description of the rollup metric from the flexible hierarchy configuration. This property isn't returned if no description is configured.|68.0|
|`metricName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Display name of the rollup metric from the flexible hierarchy configuration.|68.0|
|`nodeMeasureType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Type of rollup that was requested. The value matches a `NodeMeasureType` picklist value on the Flexible Hierarchy Node Summary object.|68.0|
|`pagination`|[`ConnectApi.FlexibleHierarchySummaryRollupDetailsPaginationRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-summary-rollup-details-pagination.md)|Pagination details of the breadth-first window of summary rollup records.|68.0|
|`records`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchySummaryRollupRecordRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-summary-rollup-record.md)>|Summary rollup records on this page, in breadth-first order from the root.|68.0|
