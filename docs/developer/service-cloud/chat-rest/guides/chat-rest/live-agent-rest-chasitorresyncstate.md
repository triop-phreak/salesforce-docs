---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa76c01dc44fcd368539539af3ff78645565b884a95e4ff61e2dd05256c6ee0a
title: ChasitorResyncState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-chasitorresyncstate.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitorresyncstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 735dadb9c28af73f4208f1f71e4ecaecf03937b08b1fc66ec9f419b63c9110ec
products:
  - Service Cloud
---

# ChasitorResyncState

Reestablishes the chat visitor's state, including the details of the chat, after a ReconnectSessionrequest is completed.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/Chasitor/ChasitorResyncState`

Where `HOSTNAME` is a variable.

## Formats

JSON

## HTTP methods

POST

## Request headers

`X-LIVEAGENT-API-VERSION`

`X-LIVEAGENT-AFFINITY`

`X-LIVEAGENT-SESSION-KEY`

## Request parameters

None

## Query parameters

None

## Request body

ChasitorResyncState

## Response body

None

**See Also**  


-   [ReconnectSession](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-reconnectsession.md)

