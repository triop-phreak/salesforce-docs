---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c411d21a372ff6a817a32a7d5bc1f653a62d3f83e4223681f4c30e5927aa3ac3
title: Set a Routing Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-set-routing-order.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-routing-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22cbcf90315c95c8c7008ec5e94e6d31c9fe2e743430fdf5698d57593b29b367
products:
  - Service Cloud
---



# Set a Routing Order

Set a list of user IDs and button IDs on your Embedded Service deployment to replace the assigned chat button. When a customer requests a chat, it’s routed to the first available user or button in the list.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


`embedded_svc.settings.fallbackRouting = ["...", “...”]`

With version 5.0 and later code snippets, you have the following parameter available as a code comment.

`//embedded_svc.settings.fallbackRouting = []; //An array of button IDs, user IDs, or userId_buttonId`

Accepted values are:

-   `userId`
-   `buttonId`
-   `userId_buttonId`

**tip:** This parameter overrides the assigned chat button you’ve set for the Embedded Service deployment in Setup. If the users and buttons you include in your array aren’t available, the chat isn’t routed to the assigned button. We recommend including your assigned button’s ID at the end of your array.

**note:** The language on a label is set only with the `embedded_svc.settings.language` parameter, not the chat button.

**See Also**  


-   [Fallback Routing in Pre-Chat Forms](https://developer.salesforce.com/docs/atlas.en-us.live_agent_dev.meta/live_agent_dev/live_agent_direct_to_agent_fallback_in_prechat_form.htm)

