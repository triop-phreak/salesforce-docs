---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ec1ac1e504b7b66606026f650bf8a739f07aa16926b78fd7b430c77e2ef0c6a
title: "Learn About the Template Bot: Welcome Dialogs"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_template_welcome.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_template_welcome.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64808b7c87d01c6dbc466b617a61b51116966ecd6e617c3ab462ac528099f9c1
description: Learn about how the bot kicks off the conversation and guides the end user towards common tasks.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Learn About the Template Bot: Welcome Dialogs

Learn about how the bot kicks off the conversation and guides the end user towards common tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The Welcome dialog is included with all Salesforce bots—it greets your end users that are interacting with the bot. In the Intro Template’s Welcome dialog, you see the customized greeting, which includes the bot name you specified in the Guided Setup Flow:

![The Welcome message dialog step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_template_welcome_2.png)

But even before the greeting, there’s an action dialog step that calls the flow Einstein Bots: Get Customer Context. This action is designed to get context from the bot’s pre-chat form or the Messaging Session object, so the bot can have a more personalized conversation with your users.

The Get Customer Context action gets user details, such as name, email, phone number, and company name. It also pre-creates a case, contact, or lead, if it exists. The bot then uses this information to skip irrelevant questions and dialogs. For example, if the user already provided their name, the bot skips the questions asking for first name and last name.

The bot automatically moves from the Welcome dialog to the Main Menu dialog. Here, you see a rule action that calls the Clear Memory dialog:

![A rule dialog step that clears the memory of certain variables.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_template_main_menu_clear_2.png)

This dialog clears the values of certain variables to allow users to go back through the bot again. Read more about it in [Conversation Loopback](https://help.salesforce.com/s/articleView?id=service.bots_service_template_supporting_dialogs.htm&release=264.0.0&type=5 "Bots work best with supporting dialogs that help create a great customer experience. Learn about key dialogs: Agent Transfer, Anything else, Clear Memory, Confused, and End Chat. Explore intent data used for exact matching.").