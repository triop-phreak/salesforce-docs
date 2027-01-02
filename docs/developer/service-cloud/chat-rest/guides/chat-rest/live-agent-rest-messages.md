---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7396c40fe881c2a49ccc5bd230ef5ddc0c5f75dda5d4d54083c5c4aa0f849a0
title: Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-messages.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 623bf2a86bde3349c457f7b061f797fb94fcf1c401fe0d2e13bd083b79562038
products:
  - Service Cloud
---

# Messages

Returns all messages that were sent between agents and chat visitors during a chat session.

For a complete list of responses for the `Messages` resource, see [Chat REST API `Messages` Response Objects](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-messages-responses-overview.md).

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/System/Messages`

Where `HOSTNAME` is a variable.

## Formats

JSON

## HTTP methods

GET

## Request headers

X-LIVEAGENT-API-VERSION

`X-LIVEAGENT-AFFINITY`

`X-LIVEAGENT-SESSION-KEY`

## Request parameters

None

## Query parameters

`ack`—The `ack` query parameter is a sequencing mechanism that allows you to poll for messages on the Live Agent server. The first time you make the `Messages` request, the `ack` parameter is set to –1. To guarantee that you receive the messages from the server in the correct order, update the `ack` value in the next request with the `sequence` value from the preceding response. You receive a `sequence` value only if the response code is 200, which is the response if there are new messages. If the response code is 204, there are no messages and the client doesn't provide a `sequence` value. In this case, run the `Messages` request with the same `ack` value as the previous request.

## Request body

None

## Response body

[`Messages` response](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-response-bodies.md#messages)

## Troubleshooting

If your request doesn't receive an HTTP response and fails, retry the request. If you don't retry the request before the chat session times out, the session expires. The timeout value that determines how long you have to attempt to send requests before the server expires the session is configured in **Chat Deployment** in **Salesforce Setup**.

- **[Chat REST API Messages Response Objects](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-messages-responses-overview.md)**


    The `Messages` request returns an array of objects that represent all the events that occurred during an agent’s chat with a chat customer.

**See Also**

- [Your Message Long Polling Loop](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-http-long-polling-loop.md)
