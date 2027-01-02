---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9a1a6645e5c11b69398efff9cf83d2a951907bf6e361b56c21eebeb3f8f1da3
title: RRA Insight Graph
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-insight-graph.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-graph.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5ad9584be0b30a39359aa7ac0f25d0f5ac1d4c7b7ff614d8db3a574ec9fe477
products:
  - Industry Solutions
---

# RRA Insight Graph

Output representation of graph payload, such as nodes and edges for UI rendering.

## JSON Example



```nolang
{
    "objects": [
      {
        "entityId": "rra-entity-001",
        "flexNodeId": "a2Zxx0000000AAA",
        "resolutionStatus": "RESOLVED",
        "resolutionConfidence": 0.92,
        "isAccessRestricted": false,
        "entityAttributes": {
          "type": "Person",
          "name": "Jane Doe",
          "title": "VP Finance",
          "company": "Acme Corp"
        }
      },
      {
        "entityId": "rra-entity-002",
        "flexNodeId": "a2Zxx0000000AAB",
        "resolutionStatus": "RESOLVED",
        "resolutionConfidence": 0.95,
        "isAccessRestricted": false,
        "entityAttributes": {
          "type": "Person",
          "name": "John Smith",
          "title": "Director of Procurement",
          "company": "Acme Corp"
        }
      }
    ],
    "relationships": [
      {
        "relationshipId": "rra-rel-100",
        "relationshipType": "WORKS_WITH",
        "predicate": "Jane Doe collaborates with John Smith on procurement initiatives.",
        "relationshipSummary": "Jane and John have collaborated on procurement initiatives since 2024.",
        "strength": 0.78,
        "validityScore": 0.84,
        "actionabilityScore": 0.71,
        "isActionable": true,
        "status": "ACTIVE",
        "notes": null,
        "flexEdgeId": "a2Yxx0000000BBB",
        "fromEntityId": "rra-entity-001",
        "toEntityId": "rra-entity-002",
        "evidenceIds": [
          "rra-evid-9001"
        ]
      }
    ],
    "sources": [
      {
        "sourceId": "rra-src-10",
        "sourceType": "DATA_CLOUD_NOTE",
        "sourceReference": "DCRRANote:0hNxx0000000CCC",
        "sourceMetadata": {
          "noteSource": "SalesEmail",
          "retrievedAt": "2026-01-15T21:01:00.000Z"
        },
        "confidenceScore": 0.90,
        "dataSensitivity": "INTERNAL"
      }
    ],
    "evidence": [
      {
        "evidenceId": "rra-evid-9001",
        "relationshipId": "rra-rel-100",
        "sourceId": "rra-src-10",
        "contentHash": "b94d27b9934d3e08a52e52d7da7dabfa",
        "evidenceSnippet": "Jane mentioned she has been partnering with John on procurement for the past two quarters.",
        "startOffset": 0,
        "endOffset": 91,
        "evidenceQuality": 0.80,
        "additionalDetails": null
      }
    ]
  }
```

## Properties

| Property Name   | Type                                                            | Description                                                       | Filter Group and Version | Available Version |
| --------------- | --------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------ | ----------------- |
| `evidence`      | [Rra Rel Evidence](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-rel-evidence.md)[]     | List of evidence records that support relationships in the graph. | Big, 67.0                | 67.0              |
| `objects`       | [Rra Entity](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-entity.md)[]                 | List of objects nodes included in the relationship insight graph. | Big, 67.0                | 67.0              |
| `relationships` | [Rra Relationship](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-relationship.md)[]     | List of relationships (edges) between objects in the graph.       | Big, 67.0                | 67.0              |
| `sources`       | [Rra Insight Source](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-source.md)[] | List of sources that's used to derive relationships in the graph. | Big, 67.0                | 67.0              |
