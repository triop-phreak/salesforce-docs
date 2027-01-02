---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04be155dc0bef2b92e89bbcaf42c47d0816e2f00544609bddc19e8b364c52ba7
title: Customize the Online, Offline, and Loading Chat Text
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-set-chat-text.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-chat-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d2930292d56a7fc7fba60dd8f47acfc597e32ad325e663d33775a01951a78c0
products:
  - Service Cloud
---



# Customize the Online, Offline, and Loading Chat Text

Set the text that’s displayed to your customers in the chat window when there are agents available, when there aren’t agents available, and when the chat is connecting to an agent. We recommend customizing your labels in Embedded Service setup, but you can use these settings to override what you have in Setup.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


## Online text

`embedded_svc.settings.defaultMinimizedText = "..."`

To customize the text that appears in the chat button when agents are online, set the parameter to whatever text you want to show. If you don’t specify a value, the default text “Chat with an Expert” is used.

**important:** The `defaultMinimizedText` parameter is available only for version 3.0 and later code snippets. If you’re using an earlier code snippet version, use the `onlineText` parameter.

## Offline text

`embedded_svc.settings.disabledMinimizedText = "..."`

To customize the text that appears in the chat button when agents are offline, set the parameter to whatever text you want to show. If you don’t specify a value, the default text “Agent Offline” is used.

**important:** The `disabledMinimizedText` parameter is available only for version 3.0 and later code snippets. If you’re using an earlier code snippet version, use the `offlineText` parameter

## Offline support text

`embedded_svc.settings.offlineSupportMinimizedText = “...”`

To customize the text that appears in the chat button when agents are offline and the Embedded Service deployment has offline support enabled, set the parameter to whatever text you want to show. If you don’t specify a value, the default text “Contact Us” is used.

## Loading text

`embedded_svc.settings.loadingText = "..."`

To customize the text that appears in the chat button when the chat window is loading, set the parameter to whatever text you want to show. If you don't specify a value, the default text "Loading" is used.

**note:** `embedded_svc.settings.loadingText` replaced `embedded_svc.settings.onlineLoadingText` for version 3.0 and later code snippets.

