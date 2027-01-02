---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f163546568dec43273b572742058979abf1ad9f298c4530ac6bc6f3fc293bba2
title: Availability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-availability.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b1cbfde80c4dd73f2a2cc5d6183a1526ae20df4010f795f33954c9f417f966a
products:
  - Service Cloud
---

# Availability

Indicates whether a chat button is available to receive new chat requests.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/Visitor/Availability`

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

  - : The ID of the Salesforce organization that's associated with the Live Agent deployment.

- `deployment_id`

  - : The 15-digit ID of the Chat deployment that the chat request was initiated from.

- `Availability.ids`

  - : An array of object IDs for which to verify availability.

- `Availability.needEstimatedWaitTime`

  - : Indicates whether the `estimatedWaitTime` property should be filled. Specify a value of `1` to request the estimated wait time.

## Request body

None

## Response body

Availability response
