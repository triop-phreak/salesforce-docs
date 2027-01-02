---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f797b89296d68317a8d54f2f061bd51636497f8ffec9d022298f99a00f9a34d
title: List Memories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-read-memories.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-read-memories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45e26ce0a643bce6740f2609c1556ff3e0f1a914b4e9fe3afcad4591c47ecc8d
products:
  - Data 360
---
# List Memories

Retrieve a paginated list of memory entries for a category.

**URI:** `/api/v1/agentic/memory`

**HTTP Method:** `GET`

**Authentication:** Bearer JWT

## Query Parameters

| Parameter        | Type    | Required    | Description                                                                      |
| ---------------- | ------- | ----------- | -------------------------------------------------------------------------------- |
| profile_id       | String  | No          | Profile ID of the Individual or User. When provided, `profile_type` is required. |
| profile_type     | String  | Conditional | Type of profile. Values: `individual`, `employee`. Required with `profile_id`.   |
| category         | String  | No          | Memory category name. Default: `PROFILE_FACT`.                                   |
| page_token       | String  | No          | Pagination token from a previous response.                                       |
| page_size        | Integer | No          | Number of entries per page. Default: `50`. Maximum: `200`.                       |
| include_metadata | Boolean | No          | Whether to include each entry's metadata. Default: `false`.                      |

## Request Headers

| Header        | Required | Description                                                |
| ------------- | -------- | ---------------------------------------------------------- |
| Authorization | Yes      | Bearer JWT token.                                          |
| agent_id      | No       | Registered agent API name. Used to resolve the data space. |

## Response Body Schema

| Field               | Type   | Description                                                  |
| ------------------- | ------ | ------------------------------------------------------------ |
| memories            | Array  | The matching memory entries.                                 |
| memories[].memoryId | String | Identifier of the memory entry.                              |
| memories[].content  | String | Memory text.                                                 |
| memories[].metadata | Map    | Memory metadata. Returned when `include_metadata` is `true`. |
| nextPageToken       | String | Token for the next page. Empty when there are no more pages. |
| totalCount          | Long   | Total number of entries that match the query.                |

### Example Response

**Status:** `200 OK`

```json
{
  "memories": [
    {
      "memoryId": "01a0000000000002",
      "content": "customer prefers email contact",
      "metadata": {
        "created_date": "2026-09-17T14:04:58.000Z",
        "valid_to_timestamp": "2027-09-17T14:04:58.000Z",
        "provenance": "explicit",
        "agent_identifier": "agent-1"
      }
    }
  ],
  "nextPageToken": "",
  "totalCount": 1
}
```

## Error Codes

| Status Code | Description                                                       |
| ----------- | ----------------------------------------------------------------- |
| 400         | Bad Request. Invalid query parameters or missing required fields. |
| 401         | Unauthorized. Invalid or missing JWT token.                       |
| 500         | Internal Server Error.                                            |
