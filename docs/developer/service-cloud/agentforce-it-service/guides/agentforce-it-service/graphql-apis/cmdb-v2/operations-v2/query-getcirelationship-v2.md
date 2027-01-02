---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66d825101623c80efc37b9b4718eab9b07f875a21b685d37a7ff4abd35c2bb1d
title: Get Configuration Item Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/query-getcirelationship-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getcirelationship-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bb1e6443d69aa87def17be13c2bf2b7a8aaee3ed95cd2f7ead1f0bd83864381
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
query GetCnfgItemRelationships {
  getCnfgItemRelationships(id: "6545401") {
    createdOn
    developerName
    id
    relationshipType
    sourceConfigurationItemId
    sourceConfigurationItemName
    targetConfigurationItemId
    targetConfigurationItemName
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|Integer|The unique identifier of the Configuration Item whose relationships are to be retrieved.|Required|67.0|

## Response

### JSON example

This example is a sample response from the `getCnfgItemRelationships` query.

```nolang
{
  "data": {
    "getCnfgItemRelationships": [
      {
        "createdOn": "1775194238352",
        "developerName": "SD_AIFr",
        "id": "1175502",
        "relationshipType": "Allocated From",
        "sourceConfigurationItemId": "6545402",
        "sourceConfigurationItemName": "testingapplication2",
        "targetConfigurationItemId": "6545401",
        "targetConfigurationItemName": "testingbase2"
      }
    ]
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`createdOn`|String|The date and time the record was created.|68.0|
|`developerName`|String|Developer name of the configuration item.|67.0|
|`id`|Integer|Unique ID of this relationship record.|67.0|
|`relationshipType`|String|Name of the relationship type.|67.0|
|`sourceConfigurationItemId`|Integer|ID of the parent configuration item.|67.0|
|`sourceConfigurationItemName`|String|Display name of the parent configuration item.|67.0|
|`targetConfigurationItemId`|int|ID of the child configuration item.|67.0|
|`targetConfigurationItemName`|String|Display name of the child configuration item.|67.0|

