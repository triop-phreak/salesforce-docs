---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dec97290d542c3ed6d7e619ca03d899bd34c0a0bc6e43702549fb2b71e5e326
title: Custom Aura Components for Embedded Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-lightning-components.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-lightning-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4ef06b2dc0c046f02dc8e43eead53b3401c15e3310ebdebb691caa32d0707ec
products:
  - Service Cloud
---



# Custom Aura Components for Embedded Service

Use Aura components to adapt the user interface for your embedded components. Aura components are the original components and don’t offer the same flexibility and ease of use compared to Lightning Web Components.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


**important:** Use Lightning Web Components (LWC) instead of Aura components. All new Embedded Service features will only work with LWC and support for Aura components may deprecate in the future.

**note:** Embedded Service web components aren’t supported on the login page of Experience sites.

To create an Aura component, go to the Developer Console and click **File** | **New** | **Lightning Component**.

-   **[Customize the Pre-Chat Page UI with Aura Components](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-lightning-components-prechat.md)**  


    Customize the fields, layout, buttons, images, validation, or any other part of the user interface for pre-chat using a custom Aura component.

-   **[Custom Pre-Chat Component Code Samples](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-lightning-components-prechat-samples.md)**  


    You can use Aura or plain JavaScript to create your pre-chat components.

-   **[Customize the Minimized Embedded Service UI with Aura Components](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-lightning-components-minimized.md)**  


    Customize the user interface for the embedded component when it’s minimized on your web page using a custom Aura component.

-   **[Custom Minimized Component Code Samples](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-lightning-components-minimized-samples.md)**  


    The following code sample contains examples of the component, controller, and helper code for a custom minimized embedded component using Aura.

-   **[Get Settings from the Embedded Service Code Snippet](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-lightning-components-settings.md)**  


    Get settings for use with your Embedded Service Aura components. You can get the Chat button ID or deployment ID assigned to your Embedded Service deployment and the agent and chatbot avatar image URLs.


