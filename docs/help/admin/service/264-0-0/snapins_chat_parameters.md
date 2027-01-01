---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8b2c0af3736574d10302d6bbad61f0bcf6490c3d4da000ea8cff62d9720d6e6
title: Customizable Parameters in the Embedded Chat Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/snapins_chat_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.snapins_chat_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964046f4e49bfe1b16209092e2fbd034b3b6d45a160a321bf15c8a5a45ecab58
description: You can customize certain parameters that affect the appearance and behavior of the chat window so that the chat experience reflects your company’s branding. Use these parameters to customize the pre-chat background image, logo, waiting-state image, and your agent’s avatar picture. You also can customize the wording that appears on the chat button and on the chat window when the chat is loading, when agents are online, when agents are offline.
products:
  - Service Cloud
release: "264"
---
# Customizable Parameters in the Embedded Chat Code

You can customize certain parameters that affect the appearance and behavior of the chat window so that the chat experience reflects your company’s branding. Use these parameters to customize the pre-chat background image, logo, waiting-state image, and your agent’s avatar picture. You also can customize the wording that appears on the chat button and on the chat window when the chat is loading, when agents are online, when agents are offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

The following parameters are customizable in the code snippet only.

- Set the domain for your chat window to persist across subdomains: embedded\_svc.settings.storageDomain = "..."
- Set the language: embedded\_svc.settings.language = "..."
- Display the default chat button: embedded\_svc.settings.displayHelpButton = “...”
- Set a routing order: embedded\_svc.settings.fallbackRouting = \[“...”, “...”\]
- Use direct-to-button routing: embedded\_svc.settings.directToButtonRouting = function(prechatFormData) {“...”};
- Set a chatbot avatar image: embedded\_svc.settings.chatbotAvatarImgURL = “...”
- Load files for custom chat events:
    - embedded\_svc.settings.externalScripts = \[“...”, “...”\]
    - embedded\_svc.settings.externalStyles = \[“...”, “...”\]
- Pass nonstandard pre-chat details: embedded\_svc.settings.extraPrechatFormDetails = \[“...”\];

The following parameters are customizable in both the code snippet and Embedded Service setup. Settings in your code snippet override what you enter in Embedded Service setup.

- Set the chat window size and base font size:
    - embedded\_svc.settings.widgetWidth = "..."
    - embedded\_svc.settings.widgetHeight = "..."
    - embedded\_svc.settings.widgetFontSize = "..."
- Set the chat images:
    - embedded\_svc.settings.prechatBackgroundImgURL = "..."
    - embedded\_svc.settings.smallCompanyLogoImgURL = "..."
    - embedded\_svc.settings.waitingStateBackgroundImgURL = "..."
    - embedded\_svc.settings.avatarImgURL = "..."
- Customize the text on the chat window:
    - embedded\_svc.settings.defaultMinimizedText = "..."
    - embedded\_svc.settings.disabledMinimizedText = "..."
    - embedded\_svc.settings.offlineSupportMinimizedText = “...”
    - embedded\_svc.settings.loadingText = "..."

#### See Also

- [Add Your Embedded Chat to a Website](https://help.salesforce.com/s/articleView?id=service.snapins_chat_get_code.htm&release=264.0.0&type=5 "Salesforce generates a unique Embedded Service code snippet from the information you provide during setup. Copy and paste the code snippet to include chat on your web pages. Add the optional meta tag code snippet to improve performance for both mobile and desktop.")
- [Customize the Embedded Service Code Snippet](https://help.salesforce.com/s/articleView?id=service.snapins_chat_customize_code.htm&release=264.0.0&type=5 "Use a text or HTML editor to customize the optional parameters in the Embedded Service code snippet.")
- [_Embedded Service for Web Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.snapins_web_dev.meta/snapins_web_dev/snapins_web_overview.htm)