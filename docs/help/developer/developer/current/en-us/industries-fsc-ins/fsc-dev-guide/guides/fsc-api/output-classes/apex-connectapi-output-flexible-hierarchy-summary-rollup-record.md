---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2151f5f4ba1587ef6d35dd7dca185013035bc301dc8b5b83e71840fff4181bd
title: ConnectApi.FlexibleHierarchySummaryRollupRecordRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-summary-rollup-record.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-summary-rollup-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 737ff923927606594a0347216cea319bd4de0e4005eed5061d179fb33e01ba4e
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchySummaryRollupRecordRepresentation

Output representation of the summary rollup record of a flexible hierarchy node for a rollup type.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`childAggregateValue`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Aggregated value of all the child nodes, excluding the value of the node.|68.0|
|`currencyIsoCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ISO currency code. This property is returned only when `nodeMeasureUnit` is `Currency`.|68.0|
|`entityType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the object that the node represents.|68.0|
|`id`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the summary rollup record.|68.0|
|`lastModifiedDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Date and time when the summary rollup record was last modified.|68.0|
|`nodeId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the flexible hierarchy node that the summary rollup record belongs to.|68.0|
|`nodeMeasureUnit`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unit of the measure values, such as `Currency`, `Number`, or `Percentage`.|68.0|
|`nodeName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Display name of the reference record of the node.|68.0|
|`nodeValue`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Value contributed by the node.|68.0|
|`totalValue`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Combined total for the node, including the value of the node and the aggregated value of its child nodes.|68.0|
