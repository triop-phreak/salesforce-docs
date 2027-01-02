---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 219c08195d11fa5cc53790cc1c425e50fc3fec8c4a84a19da9c71cddc293eb66
title: SessionId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-sessionid.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-sessionid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6c97917836e1f52f6ea7c18473a8e1932c3a97e4e1638d6203af3b4794cc532
products:
  - Service Cloud
---

# SessionId

Establishes a new Chat session. The `SessionId` request is required as the first request to create every Chat session.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/System/SessionId/`

`https://HOSTNAME/chat/rest/System/SessionId/X_LIVEAGENT_SESSION_KEY`

Where `HOSTNAME` and `X_LIVEAGENT_SESSION_KEY` are variables.

## Formats

JSON

## HTTP methods

GET—Creates a session. Don't pass _X-LIVEAGENT-SESSION-KEY_ to the URL.

DELETE—Deletes the session. Pass _X-LIVEAGENT-SESSION-KEY_, the session key, to the URL.

## Request headers

`X-LIVEAGENT-AFFINITY`

X-LIVEAGENT-API-VERSION

## Request body

None

## Request parameters

None

## Response Body

[`SessionId` response](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-response-bodies.md#sessionid)

**See Also**

- [Your Message Long Polling Loop](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-http-long-polling-loop.md)
