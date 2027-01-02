---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afedbf1220c5bfd6845bfb68ca3d1def21a59e95589266927569a964090a3e14
title: Flexible Hierarchy Snapshot Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69684a2a94c40e57e4f1a33f800a649f2d7e7a0624c15e69dd4b9621e26a6292
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Response

Output representation of the captured structure of a flexible hierarchy snapshot, lazily loaded one context node at a time.

## JSON Example


```nolang
{
  "contextNode": {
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
    "summaryValues": []
  },
  "ancestorNodes": [
    {
      "id": "1aXxx0000004N01EAM",
      "referenceRecordId": "001xx000003GZ39AAG",
      "referenceRecordType": "Account",
      "referenceRecordTypeLabel": "Account",
      "role": "Root",
      "totalChildrenCount": 2,
      "displayValues": [],
      "summaryValues": []
    }
  ],
  "ancestorRelations": [
    {
      "id": "1aYxx0000004R01EAM",
      "predecessorNodeId": "1aXxx0000004N01EAM",
      "successorNodeId": "1aXxx0000004N02EAM",
      "displayValues": []
    }
  ],
  "childNodes": [
    {
      "id": "1aXxx0000004N03EAM",
      "predecessorNodeId": "1aXxx0000004N02EAM",
      "referenceRecordId": "001xx000003GZ41AAG",
      "referenceRecordType": "Account",
      "referenceRecordTypeLabel": "Account",
      "role": "Country",
      "totalChildrenCount": 0,
      "displayValues": [],
      "summaryValues": []
    }
  ],
  "childRelations": [
    {
      "id": "1aYxx0000004R02EAM",
      "predecessorNodeId": "1aXxx0000004N02EAM",
      "successorNodeId": "1aXxx0000004N03EAM",
      "displayValues": []
    }
  ],
  "pathToRoot": [
    "1aXxx0000004N02EAM/1aXxx0000004N01EAM"
  ],
  "pagination": {
    "hasNext": false,
    "offset": 0,
    "pageSize": 1000,
    "totalChildNodes": 4
  },
  "hierarchyConfiguration": {
    "id": "0RGDxx0000004GD1EAM",
    "relationshipGraphDefinitionVersion": "1",
    "entityDisplayFields": [
      {
        "entityName": "Account",
        "entityLabel": "Account",
        "graphViewFields": [
          "Name"
        ],
        "gridViewFields": [
          "Name"
        ]
      }
    ],
    "relationshipList": [
      {
        "parentNodeEntityApiName": "Account",
        "childNodeEntityApiName": "Account"
      }
    ],
    "summaryRollupList": []
  },
  "snapshotMetadata": {
    "hierarchyId": "1aWfiP0000006DVEBY",
    "capturedAt": "2026-07-20T08:27:26.000Z",
    "locale": "en_US",
    "navigationPolicy": "Standard",
    "schemaVersion": 1,
    "totalNodes": 16,
    "totalRelationshipCount": 15,
    "captureContext": {
      "accessModel": "reResolveInUserContext",
      "runAsIntegrationUser": false
    }
  },
  "responseStatus": {
    "statusCode": 200,
    "message": "Snapshot retrieved."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`ancestorNodes`|[Flexible Hierarchy Snapshot Node Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-node.md)[]|Context node's ancestor nodes, ordered from the immediate parent up to the root.|Big, 68.0|68.0|
|`ancestorRelations`|[Flexible Hierarchy Snapshot Relationship Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-edge.md)[]|Parent-child connections along the ancestor chain.|Big, 68.0|68.0|
|`childNodes`|[Flexible Hierarchy Snapshot Node Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-node.md)[]|Paginated list of the context node's direct children.|Big, 68.0|68.0|
|`childRelations`|[Flexible Hierarchy Snapshot Relationship Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-edge.md)[]|Parent-child connections from the context node to the returned child nodes.|Big, 68.0|68.0|
|`contextNode`|[Flexible Hierarchy Snapshot Node Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-node.md)|Node that's specified in the request. This is the node identified by `nodeId`, or the snapshot's root node when `nodeId` isn't specified.|Big, 68.0|68.0|
|`hierarchyConfiguration`|[Flexible Hierarchy Snapshot Hierarchy Configuration Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-hierarchy-configuration.md)|Frozen configuration for the snapshot, including entity display fields, relationships, and rollup definitions.|Big, 68.0|68.0|
|`pagination`|[Flexible Hierarchy Pagination Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-paginated-output.md)|Pagination details for the `childNodes` array.|Big, 68.0|68.0|
|`pathToRoot`|String[]|Paths from the context node up to the root. Each item is one full path, with node IDs joined by `/`, ordered with the context node first.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|HTTP status code and message for the API request.|Big, 68.0|68.0|
|`snapshotMetadata`|[Flexible Hierarchy Snapshot Metadata Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-metadata.md)|Metadata about the snapshot, including capture time, schema version, and provenance.|Big, 68.0|68.0|

