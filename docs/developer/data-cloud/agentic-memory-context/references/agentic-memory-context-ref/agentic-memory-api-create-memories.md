---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a6b901f40caf0dcdcd5763013ae16a8734c955948ec32617a5f6f737a3b1a95
title: Create or Update Memories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-create-memories.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-create-memories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c5fe3ad4337fc82edf2341756ee00bbc91371180019d66fd33e7d828caaf4f1
products:
  - Data 360
---
# Create or Update Memories

Create or update one or more memory entries in a category. Each entry is an upsert keyed by `memoryId`. Omit `memoryId` to create a memory. Include it to update an existing memory.

**URI:** `/api/v1/agentic/memory`

**Format:** `application/json`

**HTTP Method:** `POST`

**Authentication:** Bearer JWT

> **Note:** An update replaces the memory. Data 360 deactivates the existing entry and creates a new active entry with a new `memoryId`. Use the `memoryId` from the response in later requests.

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

| Field               | Type   | Required | Description                                                                                                                                     |
| ------------------- | ------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| memories            | Array  | Yes      | Memory entries to create or update. Minimum one entry.                                                                                          |
| memories[].memoryId | String | No       | Identifier of the memory to update. Omit to create a memory.                                                                                    |
| memories[].content  | String | Yes      | Memory text.                                                                                                                                    |
| memories[].metadata | Map    | No       | String key-value pairs. Reserved keys: `confidence_score` and `valid_to_timestamp`. See [Metadata](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-apis.md#metadata). |

### Example Request

This request creates one memory and updates another.

```json
{
  "memories": [
    {
      "content": "customer prefers email contact",
      "metadata": {
        "confidence_score": "0.92",
        "valid_to_timestamp": "2027-09-17T14:04:58Z",
        "session_id": "xyz-321"
      }
    },
    {
      "memoryId": "01a0000000000001",
      "content": "customer prefers SMS contact"
    }
  ]
}
```

## Response Body Schema

| Field               | Type   | Description                                     |
| ------------------- | ------ | ----------------------------------------------- |
| statusCode          | String | Operation status. Values: `created`, `updated`. |
| memories            | Array  | The new active memory entries.                  |
| memories[].memoryId | String | Identifier of the memory entry.                 |
| memories[].content  | String | Memory text.                                    |
| memories[].metadata | Map    | Memory metadata.                                |

### Example Response

**Status:** `200 OK`

```json
{
  "statusCode": "created",
  "memories": [
    { "memoryId": "01a0000000000002", "content": "customer prefers email contact", "metadata": {} },
    { "memoryId": "01a0000000000003", "content": "customer prefers SMS contact", "metadata": {} }
  ]
}
```

## Error Codes

| Status Code | Description                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| 400         | Bad Request. Invalid request format, missing required fields, or a malformed `confidence_score` or `valid_to_timestamp`. |
| 401         | Unauthorized. Invalid or missing JWT token.                                                                              |
| 404         | Not Found. A `memoryId` in an update entry doesn't exist or is inactive.                                                 |
| 500         | Internal Server Error.                                                                                                   |
