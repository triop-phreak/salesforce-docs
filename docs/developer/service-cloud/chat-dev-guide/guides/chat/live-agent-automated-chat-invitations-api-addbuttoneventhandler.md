---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9677b95a88200f1e3d95eb7267c4676847b1e1e3351211e8564579b00f83109
title: addButtonEventHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-automated-chat-invitations-api-addbuttoneventhandler.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api-addbuttoneventhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dd8b0e2ad54fee99283d41cb401a9283a69502a76f833c17bf9c43531c4cd21
products:
  - Service Cloud
---

# addButtonEventHandler

Use the `addButtonEventHandler` method to define an automated invitation’s behavior when certain events occur.

## Usage

Defines the behavior for an invitation when the following events occur:

-   The criteria are met for the invitation to appear on-screen.
-   The criteria are not met for the invitation to appear on-screen.
-   A customer accepts an invitation to chat.
-   A customer rejects an invitation to chat.

The event “the criteria are not met for the invitation to appear on the screen” occurs when a chat can’t reach an agent using the configured chat button or automated invitation. The event occurs when:

-   No agents are online.
-   No agents assigned to the skills associated with the button are online.
-   Online agents have the status **Away**.
-   Online agents are at capacity (set with Chat Configurations, or Presence Configurations with Omni-Channel).
-   Online agents are using Omni-Channel and are only available for other service channels.

Available in API versions 28.0 and later.

## Syntax

<code><strong>void</strong> addButtonEventHandler(<strong>String</strong> buttonId, <strong>Function</strong> callback)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`buttonId`|String|The ID of the chat button associated with the automated invitation for which to define the behavior when certain events occur.|Available in API versions 28.0 and later.|
|`callback`|function|The function to call when a particular event occurs. You must specify the invitation’s behavior for each of the [required event types](#event-types).|Available in API versions 28.0 and later.|

## Event Types

Incorporate the following event types into your `callback` function to customize the behavior of your invitation when certain events occur. You must specify the invitation’s behavior for each of the following event types.

|Function|Event Type|Syntax|Description|
|--------|----------|------|-----------|
|`callback`|BUTTON_AVAILABLE|`liveagent.BUTTON_EVENT.BUTTON_AVAILABLE`|Specifies the behavior of the automated invitation when the criteria are met for the invitation to appear on-screen.|
| |BUTTON_UNAVAILABLE|`liveagent.BUTTON_EVENT.BUTTON_UNAVAILABLE`|Specifies the behavior of the automated invitation when the criteria are not met for the invitation to appear on-screen.|
| |BUTTON_ACCEPTED|`liveagent.BUTTON_EVENT.BUTTON_ACCEPTED`|Specifies the behavior of the automated invitation when a customer accepts the invitation. This event type is only available for automated chat invitations.|
| |BUTTON_REJECTED|`liveagent.BUTTON_EVENT.BUTTON_REJECTED`|Specifies the behavior of the automated invitation when a customer rejects the invitation. This event type is only available for automated chat invitations.|

**note:** You might receive multiple events of the same type.

