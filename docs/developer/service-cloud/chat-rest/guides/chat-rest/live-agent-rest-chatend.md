---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4f772d306863ed4315a37842cb282abfbff95f9649dd619a597f71fc8d2020f
title: ChatEnd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-chatend.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c65484df0fa01bf58dc410efd0eb1f2c404c85135f02928e847b37e7284daa5
products:
  - Service Cloud
---

# ChatEnd

Indicates that a chat visitor has ended the chat.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/Chasitor/ChatEnd`

Where `HOSTNAME` is a variable.

## Formats

JSON

## HTTP methods

POST

## Request headers

X-LIVEAGENT-API-VERSION

`X-LIVEAGENT-AFFINITY`

`X-LIVEAGENT-SESSION-KEY`

`X-LIVEAGENT-SEQUENCE`

## Request parameters

None

## Query parameters

None

## Request body

`ChatEndReason`—Include the `ChatEndReason` parameter in the request body of your request to specify the reason that the chat ended. This parameter is required. For example: `{reason: "client"}`.

## Response properties

`attachedRecords`—Includes attached record IDs. You can use this Visualforce component to display the attached record IDs in the post-chat page: `<apex:outputText value="{!$CurrentPage.parameters.attachedRecords}"/><br />`.
