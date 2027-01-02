---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1262b1a3c9721d5f92877d16253250e69c1e0d3684df1aa3385a804ced6b0fa8
title: ChasitorInit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-chasitorinit.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitorinit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a9e222980c0dc72aca591a8d21a015097ef6ad09d28ebfba11d67db53fff78c
products:
  - Service Cloud
---

# ChasitorInit

Initiates a new chat visitor session. The `ChasitorInit` request is always required as the first POST request in a new chat session.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/Chasitor/ChasitorInit`

Where `HOSTNAME` is a variable.

## Formats

JSON

## HTTP methods

POST

## Request headers

`X-LIVEAGENT-API-VERSION`

`X-LIVEAGENT-AFFINITY`

`X-LIVEAGENT-SESSION-KEY`

`X-LIVEAGENT-SEQUENCE`

## Request parameters

None

## Query parameters

None

## Request body

[`ChasitorInit` request](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-request-bodies.md#chasitorinit)

## Response body

None

