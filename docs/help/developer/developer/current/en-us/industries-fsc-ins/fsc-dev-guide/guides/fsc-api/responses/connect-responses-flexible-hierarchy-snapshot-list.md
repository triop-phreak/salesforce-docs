---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9422c1b9c6f0e4cf09fa1ab18051e8e0f4bed8ca31c084941c72490b4577bbf
title: Flexible Hierarchy Snapshots Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-list.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 967db02a3c93cc446d01bcba995c3ed1ec04b0575246b220dd7cba5bc3446f60
products:
  - Financial Services
---

# Flexible Hierarchy Snapshots Response

Output representation of the list of snapshot summaries for a flexible hierarchy.

## JSON Example


```nolang
{
  "snapshots": [
    {
      "versionNumber": 3,
      "capturedDate": "2026-07-20T08:27:26.000Z",
      "totalNodes": 16,
      "totalRelationshipCount": 15,
      "captureReason": "INITIAL"
    }
  ],
  "totalCount": 3
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`snapshots`|[Flexible Hierarchy Snapshot Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-summary.md)[]|Snapshot summaries for the current page.|Big, 68.0|68.0|
|`totalCount`|Integer|Total number of snapshots that exist for the hierarchy across all pages. This count is independent of any `snapshotDate` filter.|Big, 68.0|68.0|

