---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19ab0e08f0cc0982d83fe0150ff5ce95079e002010b77baa3912337d44b5d861
title: Enhance the Pre-Chat Page for Embedded Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-prechat.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-prechat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ace92779ab5a8750d154d4e6e9238f2f911f276833fd5ea56e72f1dbf4358482
products:
  - Service Cloud
---



# Enhance the Pre-Chat Page for Embedded Chat

Pass nonstandard pre-chat details, set up direct-to-button routing, and enable pre-chat fields to fill automatically for logged-in customers.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


-   **[Pass Nonstandard Pre-Chat Details](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-prechat-details.md)**  


    Further control the pre-chat experience using parameters in your Embedded Service code snippet. Two parameters relate to the pre-chat experience: `extraPrechatFormDetails` and `extraPrechatInfo`. With these parameters, you can send information to the agent and to your org beyond what’s shown on the pre-chat form.

-   **[Follow Pre-Chat Code Examples](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-prechat-code-examples.md)**  


    During the pre-chat stage: find existing contacts, avoid attaching records to transcripts, attach a record to an existing field, or override a specific field in your org. These examples and more illustrate some common use cases for pre-chat code snippets.

-   **[Route Chats Based on Pre-Chat Responses with Direct-to-Button Routing](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-directtobutton-routing.md)**  


    Set your chat window to route chats to different chat buttons based on the customer’s pre-chat response on any and all of your pre-chat fields. Available when you upgrade your code snippet to version 4.0.

-   **[Set Pre-Chat Form Fields to Automatically Populate when Customers Log In](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-populate-prechat.md)**  


    When your customers log in, agents already know basic information like their name and email address. Use this array in your 4.0 code snippet to populate relevant pre-chat fields for them. You can mix and match fields for different record types. This information is for embedded chat windows that are placed outside of Salesforce with Lightning Out (beta). If you use your embedded window in Experience sites, you can enable the contact fields to fill in automatically in the Embedded Chat component settings.


