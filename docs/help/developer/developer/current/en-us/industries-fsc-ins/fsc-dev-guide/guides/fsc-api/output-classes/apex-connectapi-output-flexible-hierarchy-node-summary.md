---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdace8c1b377a879a641054cacd6d42941a617cde954cf26a02a3436d0cedfe0
title: ConnectApi.FlexibleHierarchyNodeSummaryRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-node-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-node-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe8653e4bdff570e4c5da4eafb8b6623d1ff944ddc47d1f245e75c300fb8094f
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyNodeSummaryRepresentation

Output representation of a rollup metric on a flexible hierarchy node. Values are returned as raw numbers. Use `nodeMeasureUnit` to interpret and format them.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`childAggregateValue`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Aggregated value of all child nodes, excluding the node's own value.|68.0|
|`lastModifiedDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Date when the rollup metric was last modified.|68.0|
|`nodeMeasureType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Financial measure or category that's summarized, such as total account balance or total opportunities.|68.0|
|`nodeMeasureUnit`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unit of the node measure type. Use this value to interpret and format `nodeValue`, `childAggregateValue`, and `totalValue`. Valid values are: `currency`, `number`, and `percent`.|68.0|
|`nodeValue`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Value contributed by the node itself.|68.0|
|`totalValue`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Total value for the node, which is the sum of the node's own value and the aggregated value of all its child nodes.|68.0|
