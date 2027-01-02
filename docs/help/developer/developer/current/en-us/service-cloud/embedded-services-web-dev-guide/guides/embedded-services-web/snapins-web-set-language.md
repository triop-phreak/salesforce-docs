---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df8141ce32be9b257afeebecf9898689d2453907a7f897a6bb81656431404a11
title: Set the Language
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-set-language.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-language.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92140f8f08f0fff5a7b10175182be5785945984c0dd0b07fd2ba579ad86387f5
products:
  - Service Cloud
---



# Set the Language

To customize the language for a deployment, including custom labels, set the parameter to a Salesforce supported language. This parameter is empty and must be set in your Embedded Service code snippet for chat.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


For example, enter 'en' or 'en-US' for English. `embedded_svc.settings.language` = `en_US`

**note:** Use only the `http` locale format (like `en-US` or `en`).

Important considerations for language translations:

-   If no language is set in the code snippet or is invalid (empty code string, wrong format, or unsupported), the **Site Guest User** language for the site associated with your Embedded Service deployment is used.
-   When Translation Workbench is disabled, the language set for the **Site Guest User** of the Site associated with your Embedded Service deployment is used.
-   The language on a label is set only with the `embedded_svc.settings.language` parameter or the **Site Guest User** language, and not the chat button.

**See Also**  


-   [Supported Languages](https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm)

