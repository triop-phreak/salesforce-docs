---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fbf7694d85e3598bec0438e4beb923dbc225b2e17994e20013f1d5c1d149b8e
title: Upsert Configuration Item Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/mutation-upsertcirelationship.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-upsertcirelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d130442e51de9bdf078f7efe6a817f903edb624a0035fa07ee0973fdb5accba
products:
  - Agentforce IT Service
---

# Upsert Configuration Item Relationship

Submit a bulk operation to create or update one or more relationships between configuration items. This is an asynchronous operation that returns a job ID, which you can use with the [`getStatus`](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getstatus.md) query to check the operation progress.

## Special Access Rules

To upsert a configuration item relationship, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner

## Request

### JSON example

```nolang
mutation UpsertCIRelationship {
  upsertCIRelationship(
    input: {
      payload: [
        {
          sourceCIId: 22
          targetCIId: 33
          relationshipType: "SD_NOVa"
        }
      ]
    }
  ) {
    id
    status
    updatedAt
    details
    totalRecordCount
    successRecordCount
    failureRecordCount
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`input`|[UpsertCIRelationshipBulkInput](#upsertcirelationshipbulkinput)|The top-level input container for the bulk create or update operation. Contains the array of configuration item relationship objects to process.|Required|66.0|

## UpsertCIRelationshipBulkInput

The top-level input container for create or update operations.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`payload`|[UpsertCIRelationshipInput](#upsertcirelationshipinput)|An array of configuration item relationship objects to be created or updated in a single bulk operation. Each element defines one relationship between a source and target configuration item.|Required|66.0|

## UpsertCIRelationshipInput

Defines the structure for a single configuration item relationship within a bulk upsert request.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sourceCIId`|String|The unique identifier of the source configuration item in the relationship.|Required|66.0|
|`targetCIId`|String|The unique identifier of the target configuration item in the relationship.|Required|66.0|
|`relationshipType`|String|The developer name of the configuration item relationship type. Use a valid relationship type developer name defined in your Configuration Management Database.|Required|66.0|

## Response

### JSON example

```nolang
{
  "data": {
    "upsertCIRelationship": {
      "id": 109,
      "status": "Processing",
      "updatedAt": "2025-11-14T10:15:00.123456Z",
      "details": "Job queued - Upsert CI Relationship - Canonical API (1 items)"
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique identifier of the asynchronous job. Use this ID with the `getStatus` query to check the operation progress and completion status.|66.0|
|`status`|String|The initial status of the asynchronous job.|66.0|
|`updatedAt`|String|The date and time when the job was created or last updated, in YYYY-MM-DDTHH:MM:SSZ format.|66.0|
|`details`|String|User message describing the job.|66.0|

**note:** After submitting the `upsertCIRelationship` mutation, use the returned job `id` with the [getStatus](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getstatus.md#get-status-of-operation) query to check the operation progress and completion status.

