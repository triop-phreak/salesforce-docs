---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13ce331c64d266f398c143fbb1f108ccfa9fdc5a49ba3d7acdd157f596d8baff
title: showWhenOffline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-chat-buttons-api-showwhenoffline.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api-showwhenoffline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f968a1e99a5c8b2a56eafa5124e387616c3d9d285e035713f8158f2bbb3aaf6
products:
  - Service Cloud
---

# showWhenOffline

Use the `showWhenOffline` method to specify what customers see when a particular button is offline.

## Usage

Displays a particular element when the specified button, agent, or agent-with-fallback-button is offline. Available in API versions 28.0 and later

## Syntax

For a button, `userId` is optional: <code><strong>void</strong> showWhenOffline(<strong>String</strong> buttonId, <strong>Object</strong> element, (optional) <strong>String</strong> userId)</code>

For an agent, use `userId` instead of `buttonId`: <code><strong>void</strong> showWhenOffline(<strong>String</strong> userId, <strong>Object</strong> element)</code>

For an agent with fallback-to-button, use both IDs (the element shows when either the agent or button is offline): <code><strong>void</strong> showWhenOffline(<strong>String</strong> buttonId, <strong>Object</strong> element, <strong>String</strong> userId)</code>

**note:** Any time you use both a `buttonId` and a `userId`, `buttonId` must appear first.

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`buttonId`|String|The ID of the chat button for which to display the specified `element` object when no agents are available to chat.|Available in API versions 28.0 and later|
|`element`|Object|The element to display when the specified button is offline.|Available in API versions 28.0 and later|
|`userId`|String|The ID of the agent to associate with the button. The `element` object is displayed when that agent is unavailable.|Available in API versions 28.0 and later|

If you specify a button ID but not a user ID in your parameters, the element displays only if the button is offline.

If you specify a user ID but not a button ID, the element displays only if the agent is offline. For example, the following syntax tracks an agent’s online status and sets the button to offline when that agent is unavailable.

```javascript
liveagent.showWhenOffline('005xx000001Sv1m', document.getElementById('liveagent_button_toAgent_offline'));
```

If you specify a button ID and an agent ID, the element displays if neither the button or the agent is available. For example, the following syntax tracks the status of an agent and a button and displays the element if neither one is available.

```javascript
liveagent.showWhenOffline('573xx0000000006', document.getElementById('liveagent_button_offline_573xx0000000006_USER1'), '005xx000001Sv1m');
```

