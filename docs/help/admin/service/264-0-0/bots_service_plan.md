---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96c24b6ed3b090c6aef290f7d0545aa2b33e0feab96fcc44a0503f798525c1ef
title: Plan Your Einstein Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 986d32e500e31c27dab6027412af2cb40d74fead249798bba61a126d7acfa125
description: Careful planning is essential to making your bot effective and your customers happy.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Plan Your Einstein Bot

Careful planning is essential to making your bot effective and your customers happy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

## Technical Planning

- Analyze the issues that your service reps are addressing to identify common issues that the bot can resolve. For example, password reset requests, order status, or routine questions, such as for store locations and hours.
- To support the questions that your Einstein bot answers for your customers, develop a set of Knowledge articles.
- Decide which channels that you want to use with your bot, such as Chat or Messaging.
- Determine whether your bot needs a custom profile to perform actions for features that require extra licenses, like Field Service. Each bot has a Bot User profile and settings that determine what the bot can access or do.
- Decide whether you want to add a persistent menu that’s always available to your customers at the bottom of the chat window. A Bot Options menu provides a quick way for customers to get to the main bot functions at any point in the chat experience.
- If you plan to let customers type their questions in chat, compile a list of the ways that customers ask for help with these issues. Using this list, compile another list of customer requests that are out of scope for your bot. This list helps you smoothly address requests that the bot can’t address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note If you plan to provide a purely menu- or button-driven bot, no need to define customer intents.

## Voice and Tone Planning

- Consider a name for your bot, such as Codey the Bear, that reflects your company’s brand and voice.
- Design a Welcome greeting that identifies the bot and clarifies that it isn’t a human.
- Identify what the bot can do. Consider including an option to transfer to a service rep.