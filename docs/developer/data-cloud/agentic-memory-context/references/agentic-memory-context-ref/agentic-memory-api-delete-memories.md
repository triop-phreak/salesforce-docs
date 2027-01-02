---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34c7f5b71a14934ce2c93a08775b5d09230395dd1e58daeada0d4370cc56290e
title: Delete Memories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-delete-memories.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-memories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cd61bc38cf94dc17836202e64266a5ad286ada5c69e1989022ef52876c92754
products:
  - Data 360
---
# Delete Memories

Delete one or more memory entries. Identify each entry by its memory ID.

**URI:** `/api/v1/agentic/memory`

**Format:** `application/json`

**HTTP Method:** `DELETE`

**Authentication:** Bearer JWT

> **Note:** Deletion is permanent. You can't undo this action.

## Query Parameters

| Parameter    | Type   | Required    | Description                                                                                               |
| ------------ | ------ | ----------- | --------------------------------------------------------------------------------------------------------- |
| profile_id   | String | Conditional | Profile ID of the Individual or User. Required for profile-scoped categories, such as `sys_PROFILE_FACT`. |
| profile_type | String | Conditional | Type of profile. Values: `individual`, `employee`. Required for profile-scoped categories.                |
| category     | String | Yes         | Memory category name, such as `sys_PROFILE_FACT`.                                                         |

## Request Headers

| Header        | Required | Description                |
| ------------- | -------- | -------------------------- |
| Authorization | Yes      | Bearer JWT token.          |
| agent_id      | No       | Registered agent API name. |
| Content-Type  | Yes      | `application/json`.        |

## Request Body Schema

| Field               | Type   | Required | Description                                  |
| ------------------- | ------ | -------- | -------------------------------------------- |
| memories            | Array  | Yes      | Memory entries to delete. Minimum one entry. |
| memories[].memoryId | String | Yes      | Identifier of the memory entry to delete.    |

### Example Request

```json
{
  "memories": [{ "memoryId": "mem_abc123" }]
}
```

## Response Body Schema

| Field               | Type   | Description                             |
| ------------------- | ------ | --------------------------------------- |
| statusCode          | String | Operation status. Value: `deleted`.     |
| memories            | Array  | The deleted memory entries.             |
| memories[].memoryId | String | Identifier of the deleted memory entry. |
| memories[].content  | String | Empty for deleted entries.              |
| memories[].metadata | Map    | Empty for deleted entries.              |

### Example Response

**Status:** `200 OK`

```json
{
  "statusCode": "deleted",
  "memories": [{ "memoryId": "mem_abc123", "content": "", "metadata": {} }]
}
```

## Error Codes

| Status Code | Description                                                     |
| ----------- | --------------------------------------------------------------- |
| 400         | Bad Request. Invalid request format or missing required fields. |
| 401         | Unauthorized. Invalid or missing JWT token.                     |
| 404         | Not Found. The specified memory entry doesn't exist.            |
| 500         | Internal Server Error.                                          |
