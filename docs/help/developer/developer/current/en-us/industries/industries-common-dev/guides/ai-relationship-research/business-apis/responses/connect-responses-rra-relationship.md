---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46a1d06e6687e3278708a18b15725a1c22011eca377b18e02221d29a97eb53ff
title: RRA Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-relationship.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-relationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d80b7896b4ee54529c47a86216741d9dadc0759ab8403965bd8de5ca611e574
products:
  - Industry Solutions
---

# RRA Relationship

Output representation that contains information about a relationship between objects in the relationship insight graph. Relationship edge maps to RRARelationship, optionally projected to FlexibleHierarchyNodeRela.

## JSON Example



```nolang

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
```

## Properties

| Property Name         | Type     | Description                                                                                | Filter Group and Version | Available Version |
| --------------------- | -------- | ------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `actionabilityScore`  | Double   | Score that indicates how actionable the relationship is for sales or engagement scenarios. | Big, 67.0                | 67.0              |
| `evidenceIds`         | String[] | List of evidence identifiers that support the relationship.                                | Big, 67.0                | 67.0              |
| `flexEdgeId`          | String   | Internal system identifier of the relationship edge.                                       | Big, 67.0                | 67.0              |
| `fromObjectId`        | String   | Identifier of the source object in the relationship.                                       | Big, 67.0                | 67.0              |
| `isActionable`        | Boolean  | Indicates whether the relationship can drive a user action (true) or not (false).          | Big, 67.0                | 67.0              |
| `notes`               | String   | Additional notes related to the relationship.                                              | Big, 67.0                | 67.0              |
| `predicate`           | String   | Natural language statement that describes the relationship between the objects.            | Big, 67.0                | 67.0              |
| `relationshipId`      | String   | Unique identifier of the relationship.                                                     | Big, 67.0                | 67.0              |
| `relationshipSummary` | String   | Summary of the relationship.                                                               | Big, 67.0                | 67.0              |
| `relationshipType`    | String   | Type of category of the relationship, such as WORKS_WITH.                                  | Big, 67.0                | 67.0              |
| `status`              | String   | Current status of the relationship, such as ACTIVE.                                        | Big, 67.0                | 67.0              |
| `strength`            | Double   | Numeric score that indicates the strength of the relationship between the objects.         | Big, 67.0                | 67.0              |
| `toObjectId`          | String   | Identifier of the target object in the relationship.                                       | Big, 67.0                | 67.0              |
| `validityScore`       | Double   | Score that indicates the reliability of the detected relationship.                         | Big, 67.0                | 67.0              |
