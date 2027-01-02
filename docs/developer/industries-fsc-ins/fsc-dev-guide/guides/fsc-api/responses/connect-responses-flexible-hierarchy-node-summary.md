---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b288d16586a5d16fa76a73de9abd598e681ebdb4056f62348da6fdf729d715
title: Flexible Hierarchy Node Summary Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-node-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5e3c93504567c3a18b7d881fbeb655a18a3b5b745480abaf43cb8f7ba8d0b7e
products:
  - Financial Services
---

# Flexible Hierarchy Node Summary Details

Output representation of a rollup metric on a flexible hierarchy node. Values are returned as raw numbers. Use `nodeMeasureUnit` to interpret and format them.

## JSON Example




```nolang
{
  "nodeMeasureType": "Credit",
  "nodeMeasureUnit": "Currency",
  "nodeValue": 1000000.0,
  "childAggregateValue": 2500000.0,
  "totalValue": 3500000.0,
  "lastModifiedDate": "2026-01-15T10:30:00.000Z"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childAggregateValue`|Double|Aggregated value of all child nodes, excluding the node's own value.|Big, 68.0|68.0|
|`lastModifiedDate`|String|Date when the rollup metric was last modified.|Big, 68.0|68.0|
|`nodeMeasureType`|String|Financial measure or category that's summarized, such as total account balance or total opportunities.|Big, 68.0|68.0|
|`nodeMeasureUnit`|String|Unit of the node measure type. Use this value to interpret and format `nodeValue`, `childAggregateValue`, and `totalValue`. Valid values are: `currency`, `number`, and `percent`.|Big, 68.0|68.0|
|`nodeValue`|Double|Value contributed by the node itself.|Big, 68.0|68.0|
|`totalValue`|Double|Total value for the node, which is the sum of the node's own value and the aggregated value of all its child nodes.|Big, 68.0|68.0|
