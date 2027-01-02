---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 554eac192a90bf0d6af24a685bae3c0d5f070e966da29da543acec3bc9156501
title: Build the Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/continue-build-a-request-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-build-a-request-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb577d6b1d58990c9dfdc58b7b2cadd45711921c8ae9c3aab24030fceffa0af4
products:
  - Salesforce Platform
---
# Build the Request

After the session is established, your bot can receive subsequent chat messages from the customer or client with the unique `sessionId`. For the service client to continue sending messages in an active chat session, the client sends requests with this endpoint. The `<HOST_URL>` is the **Runtime Base URL** field found in the **Add Connection** dialog when you add the connected app to the bot. See [Get Started with Einstein Bots API](https://developer.salesforce.com/docs/service/prerequisites.md).

```
https://<HOST-URL>/<version>/sessions/<session-id>/messages
```

This example shows you how to send a subsequent message in a bot session with this endpoint. Here the host URL is `https://runtime-api-na-west.prod.chatbots.sfdc.sh`.

```bash
curl --location --request POST 'https://runtime-api-na-west.prod.chatbots.sfdc.sh/v5.0.0/sessions/<SESSION_ID>/messages' \
--header 'Content-Type: application/json' \
--header 'X-Org-Id: YOUR_ORG_ID' \
--header 'X-Request-Id: YOUR_REQUEST_ID' \
--header 'Authorization: Bearer YOU_OAUTH_TOKEN' \
--data-raw 'YOUR_REQUEST_BODY.json'
```

The required path parameter is:

- `SESSION_ID`: Required. The `sessionId` returned by the bot when you start a session.

The required request headers are described in [Begin a Session](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/begin-a-session-v5.md).

- `YOUR_REQUEST_BODY.json` is the request body or payload in JSON format with a `message` object containing the message from the customer or client. The message `type` and required fields of the `message` object depends on what message type it is:

  - [A text message](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-send-a-text-message-v5.md)
  - [An answer to a question with choices](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-answer-a-question-with-choices-v5.md)
  - [A response to an escalation message to transfer to another target](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-transfer-to-another-target-v5.md)
