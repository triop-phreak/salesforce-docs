---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0ff3b679ff3790bee8685b79bf00ed9d1660ed5fe3c313cb60343bb892d9579
title: Conversation Retrieval APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-conversation-retrieval-apis.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-conversation-retrieval-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0930342461f50080c6b5af0e54c94060ee6a35e1b379e442e7f7e4625d92e103
products:
  - Data 360
---
# Conversation Retrieval APIs

Retrieve conversation data from Data 360's real-time hot layer. These read-only endpoints expose conversation Data Graphs stored in the hot layer, providing filtered access to conversation history, entries, and participant information.

**Base Path:** `/api/v1/agentic` (also aliased at `/personalization/v1/agentic`)

**Authentication:** Bearer JWT token

**Required Header:** `agent_id` — Agent identifier

**Available in:** All editions supported by Data 360. See [Data 360 edition availability].

> **Note:** These are read-only endpoints. All conversation writes must go through the [Conversation Ingest APIs].

## Pagination

All three read endpoints follow the same pagination pattern.

1. The first response may include `nextPageToken` if more results exist.
2. To retrieve the next page, replay the same request with the `page_token` query parameter set to the value of `nextPageToken`.
3. When `nextPageToken` is absent or empty, iteration is complete.

To control the number of results per page, set the `page_size` query parameter.

**Example:**

First request:

```
GET /api/v1/agentic/conversations?owner_id=003AB000000XYZ&owner_type=individual
```

Response includes: `"nextPageToken": "eyJvZmZzZXQiOjUwfQ=="`

Second request:

```
GET /api/v1/agentic/conversations?owner_id=003AB000000XYZ&owner_type=individual&page_token=eyJvZmZzZXQiOjUwfQ==
```

## Considerations

- **owner_type requirement:** Required on List Conversations and List Sessions endpoints. Optional on Get Conversation endpoint.
- **agent_id location:** `agent_id` is a required header, not a query parameter. All three endpoints reject requests without it.
- **scope parameter:** Only available on Get Conversation endpoint. Not supported on List Conversations or List Sessions.
- **Error model:** Read API errors return this format:

```json
{
  "timestamp": "2026-06-18T14:22:00Z",
  "error": "CDP_NOT_FOUND",
  "message": "Conversation not found",
  "path": "/server/api/v1/agentic/conversations/conv-999",
  "tenantId": "a360/prod/00D...",
  "internalErrorCode": "CONV_404",
  "details": {}
}
```
