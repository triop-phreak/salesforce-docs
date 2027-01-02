---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91a238fd2d6f3da25707032cc1e76f04454b67966743283dd93edcba2e67669e
title: Flexible Hierarchy Snapshot Node Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-node.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8d44048f125b091ecee86e45beb1293ce81aefb77c00c10b84d75dcefc12df0
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Node Details

Output representation of the captured node in a flexible hierarchy snapshot, including frozen field values and rollup metrics.

## JSON Example


```nolang
{
  "id": "1aXxx0000004N02EAM",
  "predecessorNodeId": "1aXxx0000004N01EAM",
  "referenceRecordId": "001xx000003GZ40AAG",
  "referenceRecordType": "Account",
  "referenceRecordTypeLabel": "Account",
  "role": "Region",
  "totalChildrenCount": 4,
  "displayValues": [
    {
      "fieldName": "Name",
      "fieldLabel": "Account Name",
      "fieldType": "String",
      "fieldValue": "EMEA Region",
      "isLookup": false,
      "isNameField": true
    }
  ],
  "summaryValues": [
    {
      "metric": "Revenue",
      "metricLabel": "Revenue",
      "measureUnit": "Currency",
      "isoCode": "USD",
      "nodeContribution": 1000000.0,
      "childrenContribution": 2500000.0,
      "totalContribution": 3500000.0
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`displayValues`|[Flexible Hierarchy Snapshot Display Value Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-display-value.md)[]|Frozen field cells captured at snapshot time.|Big, 68.0|68.0|
|`id`|String|ID of the flexible hierarchy node.|Big, 68.0|68.0|
|`predecessorNodeId`|String|ID of the parent node. This value is omitted for the root node.|Big, 68.0|68.0|
|`referenceRecordDeleted`|Boolean|Indicates whether the reference record this node points to no longer exists because it was deleted after the snapshot was captured (`true`) or not. This property is set only for deleted records and is otherwise absent. When `true`, render the frozen node name as plain text without a navigable link.|Big, 68.0|68.0|
|`referenceRecordId`|String|ID of the reference record this node points to.|Big, 68.0|68.0|
|`referenceRecordType`|String|API name of the reference record's object type.|Big, 68.0|68.0|
|`referenceRecordTypeLabel`|String|Display label of the reference record's object type.|Big, 68.0|68.0|
|`role`|String|Role of the flexible hierarchy node.|Big, 68.0|68.0|
|`summaryValues`|[Flexible Hierarchy Snapshot Rollup Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-summary-value.md)[]|Materialized rollup metrics captured at snapshot time.|Big, 68.0|68.0|
|`totalChildrenCount`|Integer|Total number of children of the node.|Big, 68.0|68.0|

