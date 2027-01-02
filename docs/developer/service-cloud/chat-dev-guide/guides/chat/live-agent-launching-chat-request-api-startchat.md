---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab8b8fb09c246eb3b4d9d4290899fd493b3804b952c694eb71da41c4014335e0
title: startChat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-launching-chat-request-api-startchat.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-launching-chat-request-api-startchat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a344ece9492438bea10077603161c40ef14c39bfb57bb4c0a8851bc2dbd8f58a
products:
  - Service Cloud
---

# startChat

Use the `startChat` method to request a chat from a button in a new window.

## Usage

Requests a chat from the provided button in a new window.

Optionally, you can route chats from a specific button directly to the agent with the `userId` you specify. If the agent is unavailable, you can route the chat to additional agents by specifying whether to fallback to the button’s routing rules (`true`) or not (`false`).

## Syntax

<code><strong>void</strong> startChat(<strong>String</strong> buttonId, (optional) <strong>String</strong> userId, (optional) <strong>Boolean</strong> fallback)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`buttonId`|String|The ID of the chat button for which to request a chat in a new window.|Available in API versions 28.0 and later|
|(Optional) `userId`|String|The Salesforce user ID of the agent to whom to directly route chats from the button.|Available in API versions 29.0 and later.|
|(Optional) `fallback`|Boolean|Specifies whether to fall back to the button’s routing rules (`true`) or not (`false`) if the agent with the specified `sfdcUserId` is unavailable.|Available in API versions 29.0 and later.|

