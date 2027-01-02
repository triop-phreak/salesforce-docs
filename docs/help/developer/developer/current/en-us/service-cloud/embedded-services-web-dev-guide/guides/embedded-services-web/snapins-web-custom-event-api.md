---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 281e088c02d7afed9e20962fbeffacb442c78afbc85dd813923a6f7aa5508fc9
title: Embedded Chat Custom Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-custom-event-api.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-custom-event-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb95f49501cd5f5e2a9cc034612cfc443a95902746879670cc1f34bcb19428c3
products:
  - Service Cloud
---



# Embedded Chat Custom Events

There are three APIs that let you create custom chat events with Embedded Chat. Available using Embedded Service code snippet version 5.0 and later.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


## `embedded_svc.liveagentAPI.sendCustomEvent()`

Sends a custom event to the agent console of the agent currently chatting with a customer.

|Name|Type|Description|
|----|----|-----------|
|`type`|string|The name of the custom event to send to the agent console.|
|`data`|string|Extra data you want to send to the agent console along with the custom event.|

## `embedded_svc.liveagentAPI.getCustomEvents()`

Retrieves a list of custom events from both the agent and chat visitor that are received during this chat session.

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method. It passes a JSON formatted string of the events.|

## `embedded_svc.liveagentAPI.addCustomEventListener()`

Registers a function to call when a custom event is received in the chat window.

|Name|Type|Description|
|----|----|-----------|
|`type`|string|The type of custom event you want to listen for.|
|`callback`|function|.JavaScript method called upon completion of the method. It passes an object that has two attributes: type and data.|

**See Also**  


-   [Create Custom Chat Events](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-create-custom-events.md)
-   [Load Files for Custom Chat Events](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-custom-events.md)

