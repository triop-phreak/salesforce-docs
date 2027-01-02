---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6081e76d51b46f9a8a92dbb3bd938bd3a5a4e3578faacd4f9f2202e5aabbffb8
title: ConnectApi.FlexibleHierarchyConfigurationSummaryRollupRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-configuration-summary-rollup.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-summary-rollup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a8b25a4aec2293674d988da2d43e0aafb7cafc1684f77895b7b2ee386f84a1e
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyConfigurationSummaryRollupRepresentation

Rollup metric definition from a flexible hierarchy configuration.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isPrimaryMetric`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the rollup metric is the primary metric (`true`) or not (`false`).|68.0|
|`metricDescription`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Description of the rollup metric. This value can be null.|68.0|
|`metricName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Name of the rollup metric.|68.0|
|`nodeMeasureType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Type of the rollup metric. The value is one of the picklist values of the `NodeMeasureType` field on the FlexHierNodeSummary object.|68.0|
