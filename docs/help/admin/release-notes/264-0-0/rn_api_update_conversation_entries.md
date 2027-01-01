---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36ba063a1d153b07f372eb47069f87dc8b6c513732a3ae3c9b0f4459c389bb76
title: Update Conversation Entries After They're Created with the Conversation Data API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_update_conversation_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_update_conversation_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e590810df2bc43c729c3cc561b8c9eb883d178e5cb217242b03111fb008ed0e5
description: Use the Conversation Data API to update the content of existing conversation entries instead of deleting and recreating them. With this endpoint, you can correct a message's text without deleting and recreating the entry, update the payload for non-text entries, such as attachments, and associate or update related records on an entry after it's created.
products:
  - Cross Cloud
release: "264"
---
# Update Conversation Entries After They're Created with the Conversation Data API

Use the Conversation Data API to update the content of existing conversation entries instead of deleting and recreating them. With this endpoint, you can correct a message's text without deleting and recreating the entry, update the payload for non-text entries, such as attachments, and associate or update related records on an entry after it's created.

**Where:** This change applies to orgs with Enhanced Messaging and the Conversation Data API enabled. Edition availability matches the existing `GET /conversation-entries` endpoint.

**How:** To call this endpoint, you need the same access as other Conversation Data API endpoints: an External Client App configured with an Execution User who has the API Only User permission.

To update entries, send a **PATCH** request to `/conversation-entries` with the `conversationIdentifier` query parameter, and include the entries to update in the request body. Use `messageText` for entries with a Text format type, or `abstractMessagePayload` for other format types. Each entry is processed independently, and the response's `isSuccess` field, along with each entry's success value, tells you whether the update succeeded. This endpoint shares its rate limit with `GET/conversation-entries`: 90 requests per user per minute.

#### See Also

- [_Salesforce Developer Docs_: updateConversationEntries](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=updateConversationEntries)