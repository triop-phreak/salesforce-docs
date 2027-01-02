---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b4c82acdf81019988f2c54e7acd0a98a3c7e6aadf1ebd8d94711ffb6259b9e0
title: Upsert Configuration Item Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/mutation-upsertcirelationship-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-upsertcirelationship-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e812f1ae7ebb0f3bca817c9ce83dab9039b45b85330c15d1d1ea2fc55d08f1e
products:
  - Agentforce IT Service
---

# Upsert Configuration Item Relationship

Submit a bulk operation to create or update one or more relationships between configuration items.

## Special Access Rules

To upsert a configuration item relationship, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner

**See Also**  


-   [Get Operation Status](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getstatus-v2.md)

## Request

### JSON example

```nolang
mutation UpsertCnfgItemRelationships {
  upsertCnfgItemRelationships(
    input: {
      relationshipRecords: [
        {
          sourceCnfgItemId: 22
          targetCnfgItemId: 33
          relationshipType: "SD_NOVa"
        }
      ]
    }
  ) {
    id
    status
    lastModifiedOn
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
|`input`|[UpsertCIRelationshipBulkInput](#upsertcirelationshipbulkinput)|The top-level input container for the bulk create or update operation. Contains the array of configuration item relationship objects to process.|Required|67.0|

## UpsertCIRelationshipBulkInput

The top-level input container for create or update operations.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`relationshipRecords`|[RelationshipRecords](#relationshiprecords-input)|An array of configuration item relationship objects to be created or updated in a single bulk operation. Each element defines one relationship between a source and target configuration item.|Required|67.0|

## RelationshipRecords Input

Defines the structure for a single configuration item relationship within a bulk upsert request.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sourceCnfgItemId`|String|The unique identifier of the source configuration item in the relationship.|Required|67.0|
|`targetCnfgItemId`|String|The unique identifier of the target configuration item in the relationship.|Required|67.0|
|`relationshipType`|String|The developer name of the configuration item relationship type. Use a valid relationship type developer name defined in your Configuration Management Database.|Required|67.0|

## Response

### JSON example

```nolang
{
  "data": {
    "upsertCnfgItemRelationships": {
      "id": 109,
      "status": "Processing",
      "lastModifiedOn": "2025-11-14T10:15:00.123456Z",
      "details": "Job queued - Upsert CI Relationship - Canonical API (1 items)",
      "totalRecordCount": 100,
      "successRecordCount": 90,
      "failureRecordCount": 10
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique identifier of the asynchronous job. Use this ID with the `getStatus` query to check the operation progress and completion status.|67.0|
|`status`|String|The initial status of the asynchronous job.|67.0|
|`lastModifiedOn`|String|The date and time when the job was created or last updated, in YYYY-MM-DDTHH:MM:SSZ format.|67.0|
|`details`|String|User message describing the job.|67.0|
|`totalRecordCount`|Integer|The total records in the request.|67.0|
|`successRecordCount`|Integer|The total records processed successfully.|67.0|
|`failureRecordCount`|Integer|The total records that failed.|67.0|

**note:** After submitting the `upsertCnfgItemRelationships` mutation, use the returned job `id` with the `getOperationStatus` query to check the operation progress and completion status.

