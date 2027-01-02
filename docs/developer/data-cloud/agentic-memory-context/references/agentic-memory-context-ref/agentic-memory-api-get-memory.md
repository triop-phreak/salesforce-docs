---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fe34aba90ab62cbf3710ecbfe8c4de877a21fd017af5c5e172ac29580675c34
title: Get Memory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-get-memory.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-memory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a70eb01c1d4a196fa475ee7058814f2d0a594b0a1f1be9cf9e5efe057817aacd
products:
  - Data 360
---
# Get Memory

Retrieve a single memory entry by its memory ID.

**URI:** `/api/v1/agentic/memory/{memoryId}`

**HTTP Method:** `GET`

**Authentication:** Bearer JWT

## Path Parameters

| Parameter | Required | Description                     |
| --------- | -------- | ------------------------------- |
| memoryId  | Yes      | Identifier of the memory entry. |

## Query Parameters

| Parameter        | Type    | Required    | Description                                                                      |
| ---------------- | ------- | ----------- | -------------------------------------------------------------------------------- |
| profile_id       | String  | No          | Profile ID of the Individual or User. When provided, `profile_type` is required. |
| profile_type     | String  | Conditional | Type of profile. Values: `individual`, `employee`. Required with `profile_id`.   |
| category         | String  | No          | Memory category name. Default: `PROFILE_FACT`.                                   |
| include_metadata | Boolean | No          | Whether to include the entry's metadata. Default: `false`.                       |

## Request Headers

| Header        | Required | Description                                                |
| ------------- | -------- | ---------------------------------------------------------- |
| Authorization | Yes      | Bearer JWT token.                                          |
| agent_id      | No       | Registered agent API name. Used to resolve the data space. |

## Response Body Schema

| Field    | Type   | Description                                                  |
| -------- | ------ | ------------------------------------------------------------ |
| memoryId | String | Identifier of the memory entry.                              |
| content  | String | Memory text.                                                 |
| metadata | Map    | Memory metadata. Returned when `include_metadata` is `true`. |

### Example Response

**Status:** `200 OK`

```json
{
  "memoryId": "01a0000000000002",
  "content": "customer prefers email contact",
  "metadata": {}
}
```

## Error Codes

| Status Code | Description                                 |
| ----------- | ------------------------------------------- |
| 400         | Bad Request. Invalid query parameters.      |
| 401         | Unauthorized. Invalid or missing JWT token. |
| 404         | Not Found. The memory entry doesn't exist.  |
| 500         | Internal Server Error.                      |
