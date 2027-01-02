---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dab84f6a51cc5e3060ec02b9368dc668316c2cde7de2ac336a3b26ec8271b11
title: RRA Entity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-entity.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-entity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e20186d79992484f261134032d5e0cedd427f5871689a3dc729393021d48a82
products:
  - Industry Solutions
---

# RRA Entity

Output representation that contains information about an object in the relationship insight graph.

## JSON Example



```nolang
[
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
    ]
```

## Properties

| Property Name          | Type                 | Description                                                                       | Filter Group and Version | Available Version |
| ---------------------- | -------------------- | --------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `flexNodeId`           | String               | Internal system identifier of the graph node.                                     | Big, 67.0                | 67.0              |
| `isAccessRestricted`   | Boolean              | Indicates whether access to the object is restricted (true) or not (false).       | Big, 67.0                | 67.0              |
| `objectAttributes`     | Map\<String, Object> | Attributes of the object, such as type, name, title, and associated organization. | Big, 67.0                | 67.0              |
| `objectId`             | String               | Unique identifier of the object.                                                  | Big, 67.0                | 67.0              |
| `resolutionConfidence` | Double               | Confidence score that indicates the accuracy of the object resolution.            | Big, 67.0                | 67.0              |
| `resolutionStatus`     | String               | Resolution status of the object.                                                  | Big, 67.0                | 67.0              |
