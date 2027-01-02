---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4900046e7a31b6139034f93b8c264a68428a4bffebc2930a456d76e15ad7a2cd
title: Get Relationship Insights
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-get-relationship-insights.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-get-relationship-insights.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e19852bb8e51edac4e08a8e930402edaf86e0647335e82f2ab8629437049fc76
products:
  - Industry Solutions
---

# Get Relationship Insights

Output representation of the full viewable insight graph.

## JSON Example



```nolang
{
  "insight": {
    "insightId": "rra-insight-000456",
    "status": "COMPLETED",
    "triggerSource": "MANUAL_CLICK",
    "aiScoringModelDefId": "a0Bxx0000000001AAA",
    "jobId": "JOB-LEAD-9f31c",
    "lastUpdated": "2026-01-15T22:30:01.000Z"
  },
  "target": {
    "targetRecordId": "006xx0000001234AAA",
    "targetSObjectType": "Opportunity"
  },
  "graph": {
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
  },
  "links": {
    "self": "/services/data/v67.0/connect/relationship-research/insights/rra-insight-000456",
    "generate": "/services/data/v67.0/connect/relationship-research/insights"
  }
}
```

## Properties

| Property Name | Type                                                            | Description                                                                                        | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `graph`       | [Rra Insight Graph](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-graph.md)[]   | Relationship insight graph that contains objects, relationships, sources, and supporting evidence. | Big, 67.0                | 67.0              |
| `insight`     | [Rra Insight Header](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-header.md)[] | Metadata about the generated relationship insight.                                                 | Big, 67.0                | 67.0              |
| `links`       | [Rra Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-links.md)[]                   | Hypermedia links related to the insight resource.                                                  | Big, 67.0                | 67.0              |
| `target`      | [Rra Insight Target](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-target.md)[] | Identifies the Salesforce record for which the relationship insight graph is generated.            | Big, 67.0                | 67.0              |
