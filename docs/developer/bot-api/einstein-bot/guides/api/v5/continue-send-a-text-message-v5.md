---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc9af4895c609d5fdf29ab7a1fc8cb61735dea7db42cf5ccd382d7d11fd08212
title: Send a Text Message to the Bot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/continue-send-a-text-message-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-send-a-text-message-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 737e65fa64fb0ff9b042c79d0465fef9b02b2245d49f6bdf7bdd994bbcbb7900
products:
  - Salesforce Platform
---
# Send a Text Message to the Bot

Here’s a simple request body example of a customer replying to the bot with “Great.” The `message` object has the TextMessage schema in the API reference doc with a `text` type.

```json
{
    "message": {
        "sequenceId": 1,
        "type": "text",
        "text": "Great.",
        "inReplyToMessageId": "PREVIOUS_CHAT_RESPONSE_ID"
    }
}
```

The `sequenceId` is the client-generated message number. The `sessionId` must increase with every message from the client to the bot. If you’ve already started the conversation, you can enter the previous response’s message ID in `inReplyToMessageId`.
