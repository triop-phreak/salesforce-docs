---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cff58ffc78994f42f0fb30ff8ee2ddbb1f24ec73e3479cd03b0cf37726f9f9c
title: Set a Domain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-set-domain.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-domain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23e44c67b8d5e620dd5dd752387bdc7b2c063be922f124aeadee9dd98b88d64a
products:
  - Service Cloud
---



# Set a Domain

This parameter is included as a code comment in your generated code snippet for versions 2.0 and up. When you set the domain, visitors can navigate subdomains during a chat session without losing their chat. Make sure that each page where you want to allow chats contains the code snippet.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


`embedded_svc.settings.storageDomain = "..."`

To specify the domain for your deployment, set the parameter to whatever top-level domain you use for chats.

**important:** -   The `storageDomain` parameter is available only for version 2.0 and later code snippets, and it’s required if you want your chat window to persist across subdomains. If you don’t set this parameter, chats use the domain of the container page.
-   Follow the format mywebsite.com for your domain. Don’t include a protocol (`http://mywebsite.com` or `https://mywebsite.com`) or a trailing slash (`mywebsite.com/`).

