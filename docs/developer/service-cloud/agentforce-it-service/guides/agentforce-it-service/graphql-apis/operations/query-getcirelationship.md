---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5546d3386c8c7d268d6b5301fcb9550b3b6ff22218a282b313261b48da4a9315
title: Get Configuration Item Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/query-getcirelationship.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getcirelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db87e8ad65693706b4c48e180d44cf3299a6ca1fdb0bb497fc0d908be286ce1c
products:
  - Agentforce IT Service
---

# Get Configuration Item Relationship

Retrieves detailed information about all configuration item (CI) relationships by using the unique identifier of a CI record.

## Special Access Rules

To query a configuration item relationship, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner
-   IT Service Configuration Item Type Reader

## Request

### JSON example

This example is a sample request to retrieve all relationships for a specific configuration item.

```nolang
query GetCIRelationships {
  getCIRelationships(id: "6545401") {
    createdOn
    developerName
    id
    relation
    source
    sourceName
    target
    targetName
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|String|The unique identifier of the Configuration Item whose relationships are to be retrieved.|Required|66.0|

## Response

### JSON example

This example is a sample response from the `getCIRelationships` query.

```nolang
{
  "data": {
    "getCIRelationships": [
      {
        "createdOn": "1775194238352",
        "developerName": "SD_AIFr",
        "id": "1175502",
        "relation": "Allocated From",
        "source": "6545402",
        "sourceName": "testingapplication2",
        "target": "6545401",
        "targetName": "testingbase2"
      }
    ]
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`createdOn`|String|The date and time the record was created.|68.0|
|`developerName`|String|Developer name of the configuration item.|66.0|
|`id`|Integer|Unique ID of this relationship record.|66.0|
|`relation`|String|Name of the relationship type.|66.0|
|`source`|Integer|ID of the parent configuration item.|66.0|
|`sourceName`|String|Display name of the parent configuration item.|66.0|
|`target`|int|ID of the child configuration item.|66.0|
|`targetName`|String|Display name of the child configuration item.|66.0|

