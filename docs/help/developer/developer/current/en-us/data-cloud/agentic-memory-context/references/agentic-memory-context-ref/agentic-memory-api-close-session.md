---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a991fe8324a11d450f25ec6072ece9bcf6db3af5069d4d43eb741bfbfa29bcc
title: Close Session
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-close-session.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-close-session.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e7236a5d9438ee7355e73fec89c6ccc14e2ef52ce4e8e24ecfec9307c7d4ca4
products:
  - Data 360
---
# Close Session

Signal that a session has ended. Triggers a final memory extraction cycle for any unprocessed messages in the session.

**URI:** `/api/v1/agentic/conversations/{conversationId}/sessions/{sessionId}/close`

**HTTP Method:** `POST`

**Authentication:** Bearer JWT

## Path Parameters

| Parameter | Required | Description |
|-----------|----------|-------------|
| conversationId | Yes | Conversation identifier. |
| sessionId | Yes | Session identifier. |

## Request Headers

| Header | Required | Description |
|--------|----------|-------------|
| Authorization | Yes | Bearer JWT token. |
| agent_id | Yes | Registered agent API name. |

## Request Body

No request body required.

## Response Body Schema

| Field | Type | Description |
|-------|------|-------------|
| statusCode | String | Operation status. Value: `closed`. |
| conversationId | String | Parent conversation identifier. |
| sessionId | String | The closed session identifier. |

### Example Response

**Status:** `202 Accepted`

```json
{
  "statusCode": "closed",
  "conversationId": "<conversationId>",
  "sessionId": "<sessionId>"
}
```

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 401 | Unauthorized. Invalid or missing JWT token. |
| 404 | Not Found. Conversation or session does not exist. |
| 500 | Internal Server Error. |
