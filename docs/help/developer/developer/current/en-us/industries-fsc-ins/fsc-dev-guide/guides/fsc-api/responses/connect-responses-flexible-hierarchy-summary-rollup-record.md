---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0812396bd82a77a3867089012c6a7a0fcb3c0883e823318a9f69772f41a0a4ab
title: Flexible Hierarchy Summary Rollup Record Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-summary-rollup-record.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-summary-rollup-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4274171c3202f5700b44e5e5420c9ce56f552c096c67d20c6377d9cb10069eb5
products:
  - Financial Services
---

# Flexible Hierarchy Summary Rollup Record Details

Output representation of the summary rollup record of a flexible hierarchy node for a rollup type.

## JSON Example




```nolang
{
  "childAggregateValue": 0,
  "currencyIsoCode": "USD",
  "entityType": "Contact",
  "id": "1hWxx00000008gfEAA",
  "lastModifiedDate": "Tue Sep 15 08:31:13 GMT 2026",
  "nodeId": "1aXxx000000040OEAQ",
  "nodeMeasureUnit": "Currency",
  "nodeName": "FHLOAD-C-06399",
  "nodeValue": 80545,
  "totalValue": 80545
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childAggregateValue`|Double|Aggregated value of all the child nodes, excluding the value of the node.|Big, 68.0|68.0|
|`currencyIsoCode`|String|ISO currency code. This property is returned only when `nodeMeasureUnit` is `Currency`.|Big, 68.0|68.0|
|`entityType`|String|API name of the object that the node represents.|Big, 68.0|68.0|
|`id`|String|ID of the summary rollup record.|Big, 68.0|68.0|
|`lastModifiedDate`|String|Date and time when the summary rollup record was last modified.|Big, 68.0|68.0|
|`nodeId`|String|ID of the flexible hierarchy node that the summary rollup record belongs to.|Big, 68.0|68.0|
|`nodeMeasureUnit`|String|Unit of the measure values, such as `Currency`, `Number`, or `Percentage`.|Big, 68.0|68.0|
|`nodeName`|String|Display name of the reference record of the node.|Big, 68.0|68.0|
|`nodeValue`|Double|Value contributed by the node.|Big, 68.0|68.0|
|`totalValue`|Double|Combined total for the node, including the value of the node and the aggregated value of its child nodes.|Big, 68.0|68.0|
