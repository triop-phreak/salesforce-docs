---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0095e150b3a76c39f3ac59f4c4569f2a67aef1f42e305194bfb0f0eeb7c749ca
title: Modify the Post-Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-postchat.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-postchat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dafbc5150804ab478491b46f659f168925961f4d453986e3ea3ad161af59bc5
products:
  - Service Cloud
---



# Modify the Post-Chat

After you add a post-chat URL for your chat button, you can specify whether it automatically opens or not. Valid values are `true` and `false`.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


`embedded_svc.settings.autoOpenPostChat = true; // or false`

By default, your chat window gives customers the option of closing the chat or opening the post-chat URL when they end a chat. To automatically display the post-chat URL instead, set this parameter to `true`.

