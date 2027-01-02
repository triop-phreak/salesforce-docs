---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6d46122116de95da7039563bb3fd554c7554da07b3dd63e95613e81f0217bde
title: Flexible Hierarchy Snapshot Relationship Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-edge.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-edge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98fc90eab3e8aa5349823472e1a325c717fea215c9e9b33f70dda807f15b816e
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Relationship Details

Parent-child connection captured in a flexible hierarchy snapshot.

## JSON Example


```nolang
{
  "id": "1aYxx0000004R01EAM",
  "predecessorNodeId": "1aXxx0000004N01EAM",
  "successorNodeId": "1aXxx0000004N02EAM",
  "displayValues": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`displayValues`|[Flexible Hierarchy Snapshot Display Value Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-display-value.md)[]|Frozen relation field cells captured at snapshot time, such as fields on a junction object.|Big, 68.0|68.0|
|`id`|String|ID of the flexible hierarchy node relation.|Big, 68.0|68.0|
|`predecessorNodeId`|String|ID of the parent flexible hierarchy node.|Big, 68.0|68.0|
|`referenceRelationId`|String|ID of the reference relation, such as a junction object record, if present.|Big, 68.0|68.0|
|`referenceRelationType`|String|API name of the reference relation, such as a junction object, if present.|Big, 68.0|68.0|
|`successorNodeId`|String|ID of the child flexible hierarchy node.|Big, 68.0|68.0|

