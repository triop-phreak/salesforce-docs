---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d764e4ab4b55370192f28b86bf7ffd972ddd69b508a4646dcdd2cb49e9f29541
title: Start, End, and Clear Embedded Chat Sessions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/embedded-services-web-start-and-end-chat.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-services-web-start-and-end-chat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf1bbef5b9cc14454928e20ccc15e7e8ce53936b829faf3cccc3b6a098c39b49
products:
  - Service Cloud
---



# Start, End, and Clear Embedded Chat Sessions

Three APIs allow you to start, end, and clear sessions for Embedded Chat. Use the Embedded Service code snippet version 5.0 and later. The APIs are not available for Experience sites with Lightning Locker enabled.

## `embedded_svc.liveAgentAPI.startChat(attributes);`

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


**note:** Embedded Chat must be a menu item on a Channel Menu deployment for Chat APIs to work with a Channel Menu. This API isn’t available for Experience sites.

The Start Chat API launches the widget and initiates a chat request. Use the `attributes` object to pass more information (contact or case details) to the API. For example, directly route to another `buttonId` or a specific `agentId` based on logic you determine. Any parameters must be passed in as an object. Your code might look like this:

```nolang
embedded_svc.liveAgentAPI.startChat({
	directToAgentRouting: {
	buttonId: “573xx0000000000”,
	// userId: “”,
	fallback: true
},
extraPrechatInfo: [],
extraPrechatFormDetails: []
});

```

To start a chat, the `attributes` object contains any of these Embedded Service parameters from the table.

|Name|Type|Description|
|----|----|-----------|
|`directToAgentRouting`|object|Direct agent routing supported only in Start Chat.<br/><ul><li>`buttonId` (string) – The button ID to request a chat (required).</li><li>`userId` (string) – The agent ID to directly route from specified button (optional, defaults to snippet buttonId).</li><li>`fallback` (boolean) – If set as true, follows the button’s `fallbackRouting` rules if the button or agent is not available (required, defaults to false).</li></ul>|
|`prepopulatedPrechatFields`|object|See: [Set Certain Pre-Chat Form Fields to Automatically Populate](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_populate_prechat.htm)<br/>If Pre-Chat is disabled, this setting is not supported for Start Chat.|
|`extraPrechatInfo`|array|See: [Pass Nonstandard Pre-Chat Details](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_prechat_details.htm)|
|`extraPrechatFormDetails`|array|See: [Pass Nonstandard Pre-Chat Details](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_prechat_details.htm)|
|`fallbackRouting`|array|See: [Set Routing Order](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_set_routing_order.htm)|
|`directToButtonRouting`|function|See: [Route Chats Based on Pre-Chat Responses](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_directtobutton_routing.htm)|

**important:** Using the API overrides the Embedded Service code snippet settings. If you don’t pass in settings to the API, you override any existing settings on the snippet.

Limitations

-   Start Chat maximizes the widget if it’s minimized. Calling the API when the end user is in an active chat request or session doesn’t initiate another chat request.
-   Start Chat attributes are not supported for Offline Support and don’t pre-populate offline support forms or submit cases.
-   To avoid opening the widget in No Agents Available dialog or Offline Support states, use the [`OnSettingsCallCompleted` event](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_chat_events.htm) to ensure that agents are available first.

## `embedded_svc.liveAgentAPI.endChat();`

The End Chat API ends the current chat (if active) and close the chat widget. It ends active chat requests or ongoing chat sessions (as ended by the visitor) and clears embedded service data related to the ongoing chat session. No parameters are required.

**note:** End Chat is not supported for the Post-Chat state.

## `embedded_svc.liveAgentAPI.clearSession();`

The Clear Sessions API ends any chat connections (if active), close the chat widget, and delete session data pertaining to all client-side chat sessions. No parameters are required.

**See Also**  


-   [Create Custom Chat Events](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_create_custom_events.htm)
-   [Bootstrap Embedded Chat](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/﻿embedded_services_web_bootstrap_chat.xml)

