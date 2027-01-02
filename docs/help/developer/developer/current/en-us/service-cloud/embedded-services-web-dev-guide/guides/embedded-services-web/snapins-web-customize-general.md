---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4751889a4d4f012a85aa17289b8e2db23246420f399259fc8902974c7b32c10
title: Adjust General Parameters in the Code Snippet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-customize-general.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-customize-general.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bb21c138ded030ef45ef38d789f121ca002219d53a5e8c714160051fa5f4c42
products:
  - Service Cloud
---



# Adjust General Parameters in the Code Snippet

Change the general parameters in your Embedded Service code snippet to improve functionality across all chat stages. Choose to resize the chat window or update the font to match branding requirements. Set the default language or change the layout for right-to-left languages. Add the domain name for chat to persist across your site’s subdomains.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


-   **[Set the Width, Height, and Base Font Size](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-size.md)**  


    Change the default sizes for your chat window in the code snippet to match your websites requirements.

-   **[Set a Domain](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-domain.md)**  


    This parameter is included as a code comment in your generated code snippet for versions 2.0 and up. When you set the domain, visitors can navigate subdomains during a chat session without losing their chat. Make sure that each page where you want to allow chats contains the code snippet.

-   **[Set the Language](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-language.md)**  


    To customize the language for a deployment, including custom labels, set the parameter to a Salesforce supported language. This parameter is empty and must be set in your Embedded Service code snippet for chat.

-   **[Set Right-to-Left Language Layout](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-rtl-language.md)**  


    This parameter is included in your generated code snippet and set to English for versions 5.0 and later. To enable right-to-left layout enhancements in Chat, set the two-letter value to the supported language in your code snippet.


