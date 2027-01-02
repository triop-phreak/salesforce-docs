---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61facff6e47815000d03c6394317806b28bbc7429b189fce952c938caeb78db7
title: startChatWithWindow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-launching-chat-request-api-startchatwithwindow.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-launching-chat-request-api-startchatwithwindow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66ee2aca86ce3186505a023e490580670f3f9ea83657f96cd48614dadf9111a2
products:
  - Service Cloud
---

# startChatWithWindow

Use the `startChatWithWindow` method to request a chat from a button using the name of a window.

## Usage

Requests a chat from the provided button using the provided window name. Available in API versions 28.0 and later.

## Syntax

<code><strong>void</strong> startChatWithWindow(<strong>String</strong> buttonId, <strong>String</strong> windowName, (optional) <strong>String</strong> userId, (optional) <strong>Boolean</strong> fallback)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`buttonId`|String|The ID of the chat button for which to request a chat in a new window.|Available in API versions 28.0 and later.|
|`windowName`|String|The name of the window.|Available in API versions 28.0 and later.|
|(Optional) `userId`|String|The Salesforce user ID of the agent to whom to directly route chats from the button.|Available in API versions 29.0 and later|
|(Optional) `fallback`|Boolean|Specifies whether to fall back to the button’s routing rules (`true`) or not (`false`) if the agent with the specified `sfdcUserId` is unavailable.|Available in API versions 29.0 and later|

