---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60847465f51aacde675d163a86ad1badf754abf86c9ccb77510e3d674f0c3645
title: Display the Default Chat Button
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-display-chat-button.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-display-chat-button.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32fd0756ecf3eb0f8b22c33ecc84269e526d3f8d175893a2f59985cae5951bfa
products:
  - Service Cloud
---



# Display the Default Chat Button

The default chat button connects your customers to the chat window so they can start a chat from your web page. Valid values are `true` and `false`.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


`embedded_svc.settings.displayHelpButton = "..."`

To display the default chat button, set this parameter to `true`. The chat button lets your customers start a chat from your web page.

