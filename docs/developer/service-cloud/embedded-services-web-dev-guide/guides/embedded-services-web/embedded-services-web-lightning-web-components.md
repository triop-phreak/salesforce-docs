---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa6712722464b834e368155185d169dd157b28711b96e5692592a1086dc8f321
title: Lightning Web Components for Embedded Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/embedded-services-web-lightning-web-components.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-services-web-lightning-web-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45d19b0df3cf71b8d4e8cdc64d410c15693bbdd4c6d39a47c79665efab0e9822
products:
  - Service Cloud
---



# Lightning Web Components for Embedded Service

Build custom chat components using Lightning Web Components in Embedded Service, which is supported in Lightning Out, Experience Cloud, and Essentials. Leverage HTML and JavaScript for a modern experience.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


**note:** Embedded Service web components aren’t supported on the login page of Experience sites.

**Base Chat Header**

`lightningsnapin-base-chat-header` enables customizations of the chat window header. Your custom chat header component must import `BaseChatHeader` from the `lightningsnapin/baseChatHeader` module, extend `BaseChatHeader`, and specify the `lightningSnapin__ChatHeader` target in the `js-meta.xml` configuration file.

For more detailed information, see [ Base Chat Header](https://developer.salesforce.com/docs/component-library/bundle/lightningsnapin-base-chat-header/) in the Components Reference Guide.

**Base Chat Message**

`lightningsnapin-base-chat-message`enables customizations of the user interface for chat messages. Your custom chat message component must import the `BaseChatMessage` from the `lightningsnapin/baseChatMessage` module, extend `BaseChatMesssage`, and specify the `lightningSnapin__ChatMessage` target in the `js-meta.xml` configuration file.

For more detailed information, see [Base Chat Message](https://developer.salesforce.com/docs/component-library/bundle/lightningsnapin-base-chat-message/documentation) in the Lightning Web Components Reference Guide.

**Base Pre-Chat**

`lightningsnapin-base-prechat` enables customization of the user interface for the pre-chat form. Your pre-chat component imports `BasePreChat` from the `lightningsnapin/basePrechat` module, extends`BasePreChat`, and specifies the `lightningSnapin__PreChat` target in the `js-meta.xml` configuration file.

For more detailed information, see [Pre-Chat Message](https://developer.salesforce.com/docs/component-library/bundle/lightningsnapin-base-prechat/) in the Lightning Web Components Reference Guide.

**Minimized**

`lightningsnapin-minimized` enables customization of the user interface for the chat minimized state. Your minimized component uses `assignHandler` and `minimize` functions from the `lightningsnapin/minimized` module and should specify the `lightningSnapin__Minimized` target in the `je-meta.xml` configuration file.

For more detailed information, see [Minimized Chat Message](https://developer.salesforce.com/docs/component-library/bundle/lightningsnapin-minimized/) in the Lightning Web Components Reference Guide.

