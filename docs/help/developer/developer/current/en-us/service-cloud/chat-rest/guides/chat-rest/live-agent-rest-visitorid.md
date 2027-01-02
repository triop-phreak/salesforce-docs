---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 039e327e2250eed510f0034f73817338891638a5a2d875d7b2cfffa8796b8cec
title: VisitorId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-visitorid.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-visitorid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2c0dc4e5042ef0f25752d4d451d53d49fad9b0aa705a4eb574890c3d380810b
products:
  - Service Cloud
---

# VisitorId

Generates a unique ID to track a chat visitor when they initiate a chat request and tracks the visitor's activities as the visitor navigates from one Web page to another.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/Visitor/VisitorId`

Where `HOSTNAME` is a variable.

## Formats

JSON

## HTTP methods

GET

## Request headers

X-LIVEAGENT-API-VERSION

## Request parameters

None

## Query parameters

- `org_id`

  - : The Salesforce organization ID

- `deployment_id`

  - : The ID of the Chat deployment that the chat request was initiated from

## Request body

None

## Response body

VisitorId response
