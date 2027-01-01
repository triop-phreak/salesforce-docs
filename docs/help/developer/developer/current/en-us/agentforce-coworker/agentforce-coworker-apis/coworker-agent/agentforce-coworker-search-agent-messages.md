---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 903e13ac5977d8c4676ca4e49b782c9d644276baf4d49b68e0aa52db49a4f304
title: Send Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/coworker-agent/agentforce-coworker-search-agent-messages.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14e1a53c226c6b04cd018a1df4d30b75f743e8efc4f77278c37fe84aee339e2e
products:
  - Agentforce
---
# Send Messages

Send a message after you [open a session](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-get-started.md#open-a-session). Answers are Markdown. Use the streaming endpoint for a chat UI. Use the synchronous endpoint when you can wait for the full answer.

Increase `message.sequenceId` by 1 for each message you send in the session. Start at 1.

## Synchronous Messages

```http
POST https://api.salesforce.com/einstein/ai-agent/v1/sessions/{SESSION_ID}/messages
Authorization: Bearer {ACCESS_TOKEN}
Content-Type: application/json

{
  "message": {
    "sequenceId": 1,
    "type": "Text",
    "text": "What are the top results for quarterly earnings?"
  }
}
```

| Field                | Description                                                                         |
| -------------------- | ----------------------------------------------------------------------------------- |
| `message.sequenceId` | An integer that increases with each message in the session.                         |
| `message.type`       | `Text` for a plain message. See Reply, Cancel, and Attachments for the other types. |
| `message.text`       | Text to send to the agent.                                                          |

```json
{
  "messages": [
    {
      "id": "a133c185-73a7-4adf-b6d9-b7fd62babb4e",
      "type": "Inform",
      "message": "This is the agent answer",
      "result": []
    }
  ]
}
```

Coworker Agent uses the standard Agent API to send a synchronous message. This page covers the message types Coworker Agent accepts. For the shared request and response contract, see Send Message.

## Streaming Messages

The streaming endpoint uses server-sent events. Declare `"chunkTypes": ["LightningChunk"]` when you open the session.

```http
POST https://api.salesforce.com/einstein/ai-agent/v1/sessions/{SESSION_ID}/messages/stream
Authorization: Bearer {ACCESS_TOKEN}
Accept: text/event-stream
Content-Type: application/json

{
  "message": {
    "sequenceId": 1,
    "type": "Text",
    "text": "What are the top results for quarterly earnings?"
  }
}
```

`LightningMessageChunk` events include `type`, `value`, and `offset`. Concatenate `value` in `offset` order to rebuild the JSON payload.

| Chunk type                          | Payload                                                                                                 |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `propertyType/search__agentMessage` | Answer text: `{"content":"<markdown>"}`                                                                 |
| `propertyType/search__toolBatch`    | Tool progress: `{"tools":[{"id":"...","status":"running"}]}`. Deduplicate by `id`. The last write wins. |

The turn ends with an `Inform` event. Its `message` is empty. Render `result`, which replays each streamed item with its final content. A turn that needs approval ends with `Confirm` instead. See Confirmations.

```text
event: Inform
data: {"type":"Inform","id":"msg_001","message":"","result":[
  {"type":"propertyType/search__agentMessage","value":{"content":"Let me search for quarterly earnings."}},
  {"type":"propertyType/search__toolBatch","value":{"tools":[{"id":"call-1","status":"success"}]}},
  {"type":"propertyType/search__agentMessage","value":{"content":"Here are the top results for quarterly earnings."}}
]}
```

Coworker Agent uses the standard Agent API stream. This page covers the Coworker Agent chunk types. For the shared stream contract, see Send Message Stream.

## Citations

Coworker Agent citations are Markdown links in the answer text. Numbered links point at sources, such as `[[1]](https://example.com/q3-report)`. Record names link to the record, such as `[Acme Corp](https://developer.salesforce.com/lightning/r/Account/001000000000001/view)`.

## Confirmations

Before the Coworker Agent creates or updates a record, it asks the user to confirm. That turn ends with a `Confirm` message instead of an `Inform` message. The `result` array describes the pending change so you can render a confirmation card. The agent can also return `Confirm` when it delegates to another Agentforce agent that requires confirmation.

## Reply, Cancel, and Attachments

| `message.type` | Description                                                                                                                                                           |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Reply`        | Answers a Confirm card, such as approving a pending write.                                                                                                            |
| `Cancel`       | Declines a pending write or withdraws a card.                                                                                                                         |
| `Attachment`   | Sends files with the message. If file upload isn't enabled, the files are dropped and only the text is processed. A message with attachments and no text is rejected. |

## See Also

- [Get Started with Coworker Agent APIs](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-get-started.md)
- [Errors](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-errors.md)
- [End a Session](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-end-session.md)
