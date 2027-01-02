---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a5e6fe4f3f3c1c3e0e1541fa674fb952b82488f333ae6cc96a9087117cded2d
title: Delete Conversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-delete-conversation.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08b5d62421fb5bfef72dd3d22ec3b0b3522ea0ade247cd14ea443b3438fb8fd4
products:
  - Data 360
---
# Delete Conversation

Delete a conversation. This endpoint performs a soft delete only.

**URI:** `/api/v1/agentic/conversations/{conversationId}`

**HTTP Method:** `DELETE`

**Authentication:** Bearer JWT

## Path Parameters

| Parameter      | Required | Description              |
| -------------- | -------- | ------------------------ |
| conversationId | Yes      | Conversation identifier. |

## Request Headers

| Header        | Required | Description                |
| ------------- | -------- | -------------------------- |
| Authorization | Yes      | Bearer JWT token.          |
| agent_id      | Yes      | Registered agent API name. |

## Request Body

No request body required.

## Response Body Schema

| Field          | Type   | Description                          |
| -------------- | ------ | ------------------------------------ |
| statusCode     | String | Operation status. Value: `deleted`.  |
| conversationId | String | The deleted conversation identifier. |

### Example Response

**Status:** `202 Accepted`

```json
{
  "statusCode": "deleted",
  "conversationId": "conv-2025-001"
}
```

## Error Codes

| Status Code | Description                                 |
| ----------- | ------------------------------------------- |
| 400         | Bad Request. Invalid request format.        |
| 401         | Unauthorized. Invalid or missing JWT token. |
| 404         | Not Found. Conversation doesn't exist.      |
| 500         | Internal Server Error.                      |
