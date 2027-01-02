---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8facbf57f6a50b8e5624a2d84d4d16db0cfdf428054d4f746ced1512cc54b92
title: Update Conversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-update-conversation.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bdb152121b5910d775707df27f28a94b3ce6770b903f9338644703bf93024f7
products:
  - Data 360
---
# Update Conversation

Rename an existing conversation. Use this endpoint when a user edits a conversation title, so the stored name matches what the user sees.

**URI:** `/api/v1/agentic/conversations/{conversationId}`

**HTTP Method:** `PATCH`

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

[TODO: Confirm how to pass the new conversation name. The API spec lists no request body.]

## Response Body Schema

| Field          | Type   | Description                          |
| -------------- | ------ | ------------------------------------ |
| statusCode     | String | Operation status. Value: `renamed`.  |
| conversationId | String | The renamed conversation identifier. |

### Example Response

**Status:** `201 Created`

```json
{
  "statusCode": "renamed",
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
