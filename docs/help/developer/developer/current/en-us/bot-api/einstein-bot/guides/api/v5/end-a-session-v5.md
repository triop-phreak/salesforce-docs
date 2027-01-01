---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31fba9c059797e4c6d237798216bb07caaec205e63cdabb88e36e2341ff34b51
title: End a Session
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/end-a-session-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/end-a-session-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6550bf0d6053c38fe8f71c3c4ab557067daeebd00eb1559e75a919f50fc75c01
products:
  - Salesforce Platform
---
# End a Session

If the bot has no more actions to take, the customer can end the session with this DELETE endpoint. If the service client doesn’t end the chat session, the session stays open for 3 days and then times out. The `<session-id>` is the ID of the active session you want to end. The `<HOST_URL>` is the **Runtime Base URL** field found in the **Add Connection** dialog when you add the connected app to the bot. See [Get Started with Einstein Bots API](https://developer.salesforce.com/docs/service/prerequisites.md).

```
https://<HOST-URL>/v5.0.0/sessions/<session-id>
```

**note:** This section describes the endpoint for API version 5 only and can’t be used with earlier versions.

This example shows you how to send a request to end a bot session with this endpoint. Here the host URL is `https://runtime-api-na-west.prod.chatbots.sfdc.sh`.

```bash
curl --location --request DELETE 'https://runtime-api-na-west.prod.chatbots.sfdc.sh/v5.0.0/sessions/<SESSION_ID>' \
--header 'Content-Type: application/json' \
--header 'X-Org-Id: YOUR_ORG_ID' \
--header 'X-Request-Id: YOUR_REQUEST_ID' \
--header 'X-Session-End-Reason: UserRequest' \
--header 'Authorization: Bearer YOU_OAUTH_TOKEN' \
```

The delete request header `X-Session-End-Reason` is required and must have one of these values.

- `UserRequest`
- `Transfer`
- `Expiration`
- `Error`
- `Other`

After the client requests to end the session, the bot responds with a session-ended message. Here, the `messages` object in the response body has the `sessionEnded` message type.

```json
{
  "botVersion": "0X9RM0000004FhS0AU",
  "messages": [
    {
      "id": "840f56d2-56ae-45d9-8510-9105912d1de2",
      "schedule": {
        "responseDelayMilliseconds": 0
      },
      "type": "sessionEnded",
      "reason": "ClientRequest"
    }
  ],
  "processedSequenceIds": [3],
  "_links": {
    "self": {
      "href": "https://<HOST-URL>/<version>/sessions/:sessionId"
    }
  }
}
```

Now that the chat session has ended, you can clean up any resources allocated to the service client.
