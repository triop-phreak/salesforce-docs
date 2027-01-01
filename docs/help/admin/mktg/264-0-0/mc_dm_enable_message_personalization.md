---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee26bd943e02eb243e9726d7917c0d8deca96580f49fc32fc80b36a317c039de
title: Distributed Marketing Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_enable_message_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enable_message_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c29e83ad3dc3d9c0019f6f8a8fcb9f26277540f6aecd6096d8f0d54e40b8bee5
description: Distributed Marketing allows you to extend powerful and dynamic content to distributed teams. You can also use it to allow those teams to interact with that content safely and efficiently.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Distributed Marketing Content

Distributed Marketing allows you to extend powerful and dynamic content to distributed teams. You can also use it to allow those teams to interact with that content safely and efficiently.

Use one or more Distributed Marketing Content Blocks alongside standard or custom content areas to create moments of collaboration that blend seamlessly into branded email messages. For example, let a user jazz up a holiday card with their own personal note and image, or provide some compelling context to market update messages.

Use Distributed Marketing with AMPscript to allow users to create custom SMS messages.

Marketing teams still manage the structure of messages, ensuring that everything is cohesive, on brand, and compliant. By augmenting this framework with collaborative content, brands are able to safely give flexibility to distributed teams. We like to call that “flexibility within a framework”.

How you choose to use Distributed Marketing content is up to you and can evolve over time. Because each message is independently configurable, you can start with assets you already have and up-level them with collaboration points when it makes sense.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Distributed Marketing uses JavaScript ES6 to enable message personalization for business users. Prevent Cross-Site Tracking must be disabled in Safari. Block third-party cookies must be disabled in Chrome.

1. **[Enable Email Personalization with Distributed Marketing Content Blocks](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_use_content_blocks.htm&release=264.0.0&type=5)**  
    Use Distributed Marketing Content Blocks in Marketing Cloud Engagement to create sections of content for Distributed Marketing business users to personalize.
2. **[Enable Custom SMS Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enable_custom_sms_messages.htm&release=264.0.0&type=5)**  
    Add AMPscript to SMS messages to allow a user to write and send a custom SMS message through Distributed Marketing. SMS messages are sent through journeys using the MobileConnect SMS message activity.
3. **[Personalization Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_personalization_data_extension.htm&release=264.0.0&type=5)**  
    Distributed Marketing creates personalization data extensions in Marketing Cloud Engagement to store personalization data Distributed Marketing users enter when personalizing email messages. We automatically create a personalization data extension for you when you first connect a journey to a campaign or enable a journey for quick send. Custom SMS messages aren’t stored here, but are available on the journey’s event data extension.
4. **[Use Legacy Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_use_legacy.htm&release=264.0.0&type=5)**  
    You can continue to use the legacy Introduction, Conclusion, and Greeting personalization options until End of Support is announced.