---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca51fd4961b67bd7b6f227183dea97889bc3c38bb140f156577f3cc5d7f9c0cb
title: Flexible Hierarchy Node Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-node-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3f70af24a3ac7a45ef112683dcdd3038259af32ab1c05332a652bedc25fb470
products:
  - Financial Services
---

# Flexible Hierarchy Node Details

Output representation of a node in a flexible hierarchy, including its reference record, rollup summaries, and child count.

## JSON Example




```nolang
{
  "id": "1aXxx0000004N02EAM",
  "role": "Region",
  "extensionEntityFields": [],
  "referenceRecord": {
    "entityType": "Account",
    "fields": [
      {
        "fieldName": "Name",
        "fieldValue": "EMEA Region"
      },
      {
        "fieldName": "BillingCity",
        "fieldValue": "London"
      }
    ]
  },
  "summaries": [
    {
      "nodeMeasureType": "Credit",
      "nodeMeasureUnit": "Currency",
      "nodeValue": 1000000.0,
      "childAggregateValue": 2500000.0,
      "totalValue": 3500000.0,
      "lastModifiedDate": "2026-01-15T10:30:00.000Z"
    }
  ],
  "totalChildrenCount": 2
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`extensionEntityFields`|[Flexible Hierarchy Entity Field Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-entity-field.md)[]|Fields from the extension entity of the flexible hierarchy node.|Big, 68.0|68.0|
|`id`|String|ID of the flexible hierarchy node.|Big, 68.0|68.0|
|`referenceRecord`|[Flexible Hierarchy Reference Entity Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-reference-entity.md)|Details of the reference record that the flexible hierarchy node points to.|Big, 68.0|68.0|
|`role`|String|Role of the flexible hierarchy node.|Big, 68.0|68.0|
|`summaries`|[Flexible Hierarchy Node Summary Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-summary.md)[]|Rollup summaries for the node. This list is empty when no summaries are configured.|Big, 68.0|68.0|
|`totalChildrenCount`|Integer|Total number of children of the node.|Big, 68.0|68.0|
