---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb25f043ebf91925b2d4a37cad97bdd523faf1952d27dc85ec8b060396afb97f
title: Customer Engagement in Industries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abeddd1ffa201ad297ff93ac29b5eed5b509f4398598f45cdf902fd6d6041899
description: Streamline your contact center and customer service experience in your Industries product with Einstein Bot Templates, Engagement objects, and Einstein Summary. Get started by using a preconfigured bot template that makes it easier to set up a bot that lets customers report an issue or view their recent cases. As your customer service representatives pick up cases, the Engagement objects store details about their interactions with customers for easy reporting and customer history. Contact center agents can then use Einstein Summary to generate summaries from records and get insights into the sales and service information for customers.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customer Engagement in Industries

Streamline your contact center and customer service experience in your Industries product with Einstein Bot Templates, Engagement objects, and Einstein Summary. Get started by using a preconfigured bot template that makes it easier to set up a bot that lets customers report an issue or view their recent cases. As your customer service representatives pick up cases, the Engagement objects store details about their interactions with customers for easy reporting and customer history. Contact center agents can then use Einstein Summary to generate summaries from records and get insights into the sales and service information for customers.

## Required Permissions for Experience Cloud Users

You can grant object access to Experience Cloud users in Industries clouds and help them use Engagement objects.

To give the users access, clone the Industries Service Excellence permission set, open the cloned set, and in Object Settings, enable Create, Read, Edit, and Delete for the Engagement Attendees, Interactions, and Topics objects. See [Enable Object and Field Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&type=5&language=en_US).

- **[Get Started with the Case Management Enhanced Bot Templates](https://help.salesforce.com/s/articleView?id=ind.case_management_bot_template.htm&release=264.0.0&type=5)**  
    Use the enhanced Industry Case Management Bot template or Case Management Lite Bot template to build an enhanced bot that allows users to report and track issues. You can deploy a bot template through a guided setup. You can customize the bot’s name, language, and Omni-Channel flow. The guided setup adds out-of-the-box dialogs that are crucial to creating a complete bot, such as transferring to an agent or gracefully handling the end of a conversation.
- **[Engagement Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.engagement_invocable_actions.htm&release=264.0.0&type=5)**  
    Engagement provides invocable actions to create and modify flows.
- **[Engagement Copilot Flows](https://help.salesforce.com/s/articleView?id=ind.engagement_flows.htm&release=264.0.0&type=5)**  
    Use Engagement Copilot flows to generate a summary of one or more engagement interactions with customers. The flows are in beta. To generate a summary, mention the record ID or record name in the Copilot utterance.
- **[AI Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&release=264.0.0&type=5)**  
    Empowers contact center executives to quickly and efficiently generate AI-driven insights within their existing workflows. AI Summary provides relevant insights in context, without requiring users to switch screens whether they are viewing a specific record or their home page. AI Summary is available on the home and record pages.

#### See Also

- [Industries Common Resources Developer Guide: Engagement](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/engagement.htm)
- [Industries Common Resources Developer Guide: Engagement Data Model](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/engagement_data_model.htm)