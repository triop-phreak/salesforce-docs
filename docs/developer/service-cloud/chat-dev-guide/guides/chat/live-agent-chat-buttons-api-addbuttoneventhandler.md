---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dad3b1f68ab6e1ce576c6c1dd5f32b0d26068184aedc96f0309055d70d8f83c
title: addButtonEventHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-chat-buttons-api-addbuttoneventhandler.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api-addbuttoneventhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bacf7fdfe44dd878cadf02918c22432e788c9087c52e6bdb4263c5219002eb0a
products:
  - Service Cloud
---

# addButtonEventHandler

Use the `addButtonEventHandler` method to define a chat button’s behavior when certain events occur. Available in API versions 28.0 and later

## Usage

Defines the behavior for a chat button when the following events occur:

-   An agent is available to chat.
-   No agents are available to chat.

The event “no agents are available to chat” occurs whenever a chat can’t reach an agent using the configured chat button. The event occurs when:

-   No agents are online.
-   No agents assigned to the skills associated with the button are online.
-   Online agents have the status **Away**.
-   Online agents are at capacity (set with Chat Configurations, or Presence Configurations with Omni-Channel).
-   Online agents are using Omni-Channel and are only available for other service channels.

## Syntax

<code><strong>void</strong> addButtonEventHandler(<strong>String</strong> buttonId, <strong>Function</strong> callback)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`buttonId`|String|The ID of the chat button for which to define the behavior when certain events occur.|Available in API versions 28.0 and later|
|`callback`|function|The function to call when a particular event occurs. You must specify the button’s behavior for each of the [required event types](#event-types).|Available in API versions 28.0 and later|

## Event Types

Incorporate the following event types into your `callback` function to customize the behavior of your button when certain events occur. You must specify the button’s behavior for each of the following event types.

|Function|Event Type|Syntax|Description|
|--------|----------|------|-----------|
|`callback`|BUTTON_AVAILABLE|`liveagent.BUTTON_EVENT.BUTTON_AVAILABLE`|Specifies the behavior of the button when the criteria are met for customers to be able to chat with an agent, such as when an agent with the correct skills is available to chat.|
| |BUTTON_UNAVAILABLE|`liveagent.BUTTON_EVENT.BUTTON_UNAVAILABLE`|Specifies the behavior of the button when no agents are available to chat.|

