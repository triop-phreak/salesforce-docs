---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 437c7169ba961cea054298694cdc7695b4346f964d8485e8c212079a6e81c573
title: Flexible Hierarchy Snapshot Metadata Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89a97f1a8b621873444b2848fadab5b926fba67b996f95448b311739cb4322ac
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Metadata Details

Metadata for a flexible hierarchy snapshot, including when it was captured, how many nodes it contains, and how it was captured.

## JSON Example


```nolang
{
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
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`captureContext`|[Flexible Hierarchy Snapshot Capture Context Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-capture-context.md)|Provenance marker recording how the snapshot was captured.|Big, 68.0|68.0|
|`capturedAt`|String|Date and time when the snapshot was captured, in ISO-8601 UTC format.|Big, 68.0|68.0|
|`hierarchyId`|String|ID of the flexible hierarchy.|Big, 68.0|68.0|
|`locale`|String|Locale in effect when the snapshot was captured.|Big, 68.0|68.0|
|`navigationPolicy`|String|Navigation policy in effect when the snapshot was captured.|Big, 68.0|68.0|
|`schemaVersion`|Integer|JSON-contract version of the snapshot payload.|Big, 68.0|68.0|
|`totalNodes`|Integer|Total number of nodes in the snapshot.|Big, 68.0|68.0|
|`totalRelationshipCount`|Integer|Total number of relationships in the snapshot.|Big, 68.0|68.0|

