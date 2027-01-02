---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f7457e0225befa47c22ad442a30c431a8d77d1801d05155eb6e52d4e9dceb0
title: Flexible Hierarchy Snapshot Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65d724acfda994bbcce69232ae4c3b55a702b8bf513a00a5ace531a87802f629
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Details

Summary of a flexible hierarchy snapshot, including the version number, captured date, node count, and why the snapshot was created.

## JSON Example


```nolang
{
  "versionNumber": 3,
  "capturedDate": "2026-07-20T08:27:26.000Z",
  "totalNodes": 16,
  "totalRelationshipCount": 15,
  "captureReason": "INITIAL"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`captureReason`|String|Reason for which the snapshot is created. Valid values are: `INITIAL` (snapshot captured when the hierarchy was first created) and `PRE_RERUN` (snapshot captured before the hierarchy was regenerated or synchronized).|Big, 68.0|68.0|
|`capturedDate`|String|Date and time when the snapshot is captured.|Big, 68.0|68.0|
|`totalNodes`|Integer|Number of nodes in the hierarchy when the snapshot is captured.|Big, 68.0|68.0|
|`totalRelationshipCount`|Integer|Number of relationships in the hierarchy when the snapshot is captured.|Big, 68.0|68.0|
|`versionNumber`|Integer|Version number of the snapshot within the flexible hierarchy.|Big, 68.0|68.0|

