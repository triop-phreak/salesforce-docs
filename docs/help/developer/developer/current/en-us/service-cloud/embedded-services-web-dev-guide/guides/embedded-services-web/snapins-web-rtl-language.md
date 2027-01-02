---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d15cefb834adff7ba07fa5b7b4c7368a56995f827f40da31f81da5db6dc7201e
title: Set Right-to-Left Language Layout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-rtl-language.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-rtl-language.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 086af1d18a2820131f290edc996deabd338bbc164870ca7022001a6d3700d0e1
products:
  - Service Cloud
---



# Set Right-to-Left Language Layout

This parameter is included in your generated code snippet and set to English for versions 5.0 and later. To enable right-to-left layout enhancements in Chat, set the two-letter value to the supported language in your code snippet.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


`embedded_svc.settings.language = ".."`

There are other settings to take care of to make sure that translation works properly. Use the Salesforce Help for guidance.

