---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d22552c17149261323fba99071f7106a36dbe45de080f749659af5231d6b27c1
title: Create an Einstein Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 129079b1c275af1128c3660ad5563be2c3bc6c933a8b1e67117215d36b8a44a9
description: You can create an Einstein Bot from a template or from scratch.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create an Einstein Bot

You can create an Einstein Bot from a template or from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note In orgs created in Summer ‘23 and later, Salesforce automatically enables enhanced Omni-Channel routing. Enhanced Omni-Channel routing doesn’t support standard bots or channels. If enhanced Omni-Channel routing is enabled for your org, we recommend [cloning your standard bots as enhanced bots](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_create_clone.htm&release=264.0.0&type=5 "Clone a standard bot as an enhanced bot to upgrade your existing conversation designs with rich content and more flexible routing."). But if you still want to use standard bots, you can switch to standard Omni-Channel routing.

Einstein Bots start from a Guided Setup Flow or by cloning an existing bot. There are two types of bots you can build from the Guided Setup Flow:

Templates are fully featured bots that deliver customized solutions tailored to your cloud or use case. You can build bots in seconds with templates that include intent data, flows, and conversation design.

Bot from Scratch is automatically fitted with tools that help create exceptional bot experiences.

- Custom Dialogs with a welcome messages and a prebuilt Main Menu.
- System Dialogs that help close bot conversations or transfer to a service rep.
- Entities and Variables to capture customer input with the correct formatting.
- Bot Analytics to measure performance.

You can launch the Guided Setup Flow from the Einstein Bots main page. To build your first bot, click **Create a New Bot**. Otherwise, click **New**.

- **[Create an Einstein Bot from a Template](https://help.salesforce.com/s/articleView?id=service.bots_service_create_from_template.htm&release=264.0.0&type=5)**  
    Choose from a variety of templates designed for your cloud or for common use cases.
- **[Create an Einstein Bot from Scratch](https://help.salesforce.com/s/articleView?id=service.bots_service_create_scratch.htm&release=264.0.0&type=5)**  
    Create a bot that includes standard Salesforce system dialogs, including Transfer to Agent and End Chat. This bot is perfect for Bot admins who want to start with a blank slate.
- **[Clone a Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_clone.htm&release=264.0.0&type=5)**  
    Admins can clone a bot quickly to help with development, or they can create a similar bot for a different use case.
- **[Use Change Sets to Migrate Bots Between Orgs](https://help.salesforce.com/s/articleView?id=service.bots_service_change_set.htm&release=264.0.0&type=5)**  
    You can use change sets to move bots between sandbox and production. Testing your bot in a sandbox and then moving it to production ensures your bot works as designed and reduces downtime.
- **[Answer Questions with Generative Knowledge Answers](https://help.salesforce.com/s/articleView?id=service.bots_service_action_knowledge.htm&release=264.0.0&type=5)**  
    Integrate generative AI into your enhanced bot with the Generative Knowledge Answers. When a customer asks your bot a question, Generative Knowledge Answers uses the Answer Questions with Knowledge agent action to search for relevant information in your knowledge base. It then generates a conversational response.
- **[Deliver Knowledge Articles with Article Answers](https://help.salesforce.com/s/articleView?id=service.bots_service_article_answers.htm&release=264.0.0&type=5)**  
    Use Article Answers to create a powerful FAQ-based bot from your Lightning Knowledge base. Article Answers combines machine learning and traditional search to accurately process complicated customer inputs, including common typos, slang, and multiple questions. Then it serves up relevant fields from your knowledge articles directly in the conversation. You can adjust Article Answers to fit your company’s voice, and you can display a subset of your knowledge articles via knowledge data categories. Plus, prebuilt feedback capturing with event logging collects article feedback from your users in real time.