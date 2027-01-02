---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 560cd0b4e63c8eaabdd31a51856c35264fe0e35050f10938a666f605b04aea15
title: MultiNoun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-multinoun.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-multinoun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd9b2f02652466519a2d73362b27148b7ca8a1bcfa3276c317e5cba1060d51b5
products:
  - Service Cloud
---

# MultiNoun

Batches multiple POST requests together if you're sending multiple messages at the same time.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/System/MultiNoun`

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

MultiNoun request

## Response body

None

