---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ec2f4ef719f49e73337f0c2e7addaa619dcc75f7c6e16348fed3e2264a8de61
title: Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-settings.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 750fffb28356d1549549162a6be63055be06378f1ee18000f180a6e9afd85b45
products:
  - Service Cloud
---

# Settings

Retrieves all settings information about the Chat deployment that's associated with your chat session. The `Settings` request is required as the first request to establish a chat visitor's session.

This resource is available in API versions 29.0 and later.

## URI

`https://HOSTNAME/chat/rest/Visitor/Settings`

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

  - : The ID of the Chat deployment that the chat request was initiated from.

- `Settings.buttonIds`

  - : An array of chat button IDs for which to retrieve settings information.

- `Settings.needEstimatedWaitTime`

  - : Indicates whether the `estimatedWaitTime` property should be filled. Specify a value of `1` to request the estimated wait time.

- `Settings.updateBreadcrumb`

  - : Indicates whether to update the chat visitor's location with the URL of the Web page that the visitor is viewing.

## Request body

None

## Response body

[`Settings` response](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-response-bodies.md#settings)
