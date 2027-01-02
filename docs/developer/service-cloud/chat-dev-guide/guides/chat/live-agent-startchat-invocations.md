---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 391c8d3225e1ad65e815ada2aad0426af478f1108ae7dbd0e6ae7586110b5891
title: Corresponding Calls for Chat Buttons
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-startchat-invocations.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-startchat-invocations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae5ac6fe73df4014164751df5794ab9a272187dd79a2d39a80a97d8db84dd8d7
products:
  - Service Cloud
---

# Corresponding Calls for Chat Buttons

Make sure your chats start correctly by aligning your calls when using buttons, direct-to-agent, and agent with fallback-to-button.

Keep in mind that the syntax for `startChat` also applies to `startChatWithWindow`, and the syntax for `showWhenOnline` also applies to `showWhenOffline`.

Use the following corresponding calls when you’re creating chats with a button, direct-to-agent, and agent with fallback-to-button:

|Scenario|Call to startChat (or startChatWithWindow)|Call to showWhenOnline (or showWhenOffline)|Call to addButtonEventHandler|
|--------|------------------------------------------|-------------------------------------------|-----------------------------|
|Button|<code>startChat(<strong>String</strong> buttonId)</code>|<code>showWhenOnline(<strong>String</strong> buttonId, <strong>Object</strong> element, (optional) <strong>String</strong> userId)</code>|<code>addButtonEventHandler( <strong>String</strong> buttonId, <strong>Function</strong> callback)</code>|
|Agent (no fallback)|<code>startChat(<strong>String</strong> buttonId, <strong>String</strong> userId, false)</code>|<code>showWhenOnline(<strong>String</strong> userId, <strong>Object</strong> element)</code>|<code>addButtonEventHandler( <strong>String</strong> userId, <strong>Function</strong> callback)</code>|
|Agent (fallback to button)|<code>startChat(<strong>String</strong> buttonId, <strong>String</strong> userId, true)</code>|<code>showWhenOnline(<strong>String</strong> buttonId, <strong>Object</strong> element, <strong>String</strong> userId)</code>|Use multiple handlers.|

