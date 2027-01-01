---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d9a9068f29ef2d4de03892f98ee868f7d40dce064e9fd6b144501239cfd23c
title: Get Started with the Intro Template Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86f814b9153eacbc0b19e4e1f921871dbdca327a9af6cfb88932c560e37806fa
description: Take a deep dive into the Einstein Bot Intro Template. You can learn how to create great bots by reviewing building tips, conversation design strategies, and bot flow. Create a bot to connect with sales, report an issue, and check the status of an issue or an order.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Get Started with the Intro Template Bot

Take a deep dive into the Einstein Bot Intro Template. You can learn how to create great bots by reviewing building tips, conversation design strategies, and bot flow. Create a bot to connect with sales, report an issue, and check the status of an issue or an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Salesforce designed the Intro Template to get you up and running with Einstein Bots as quickly as possible. This guide provides examples of common sales and service automation scenarios that you can customize for your business. After you deploy the bot through the Guided Setup Flow, you’re dropped into the Bot Builder experience with a pre-configured Bot. If the process seems daunting, don’t worry—that’s what this guide is for. In what follows, we help you understand what’s happening behind the scenes in the bot configuration.

The Intro Template is deployed through an all-new Guided Setup experience where you can customize the bot’s name, language, and use cases. Using this guided experience, you can learn how to deploy a bot in a Salesforce organization in 1 minute. To create a bot using the Intro Template, read more at [Create a New Intro Template Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_create_template.htm&release=264.0.0&type=5 "The intro template includes popular Salesforce actions such as creating a case, creating a lead, looking up an order, or adding a case comment to an existing case. To kickstart conversational experiences, the template also includes intent data.").

The Intro Template covers common major use cases for your customers. Each use case appears in the bot’s Main Menu, which directs users down different paths in the bot depending on what they select. Also included with the Intro Template are pre-built flows that handle the creation and look-up of Salesforce records. For example, the Connect with Sales dialog skill includes a flow to create a lead, and the Report an Issue dialog skill includes a flow to create a case. In addition, we added dialogs that are crucial to creating a complete bot, such as transferring to a service rep or gracefully handling the end of the conversation.

![A flowchart of the Intro Template conversation flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_template_flowchart.png)

The goal of this document is to explain each component and the best practices we used to implement each component. We hope you use these methods to elevate your own bots, so your customers have a great experience every time. These small steps take good bots and turn them into great bots.

- **[Create an Intro Template Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_create_template.htm&release=264.0.0&type=5)**  
    The intro template includes popular Salesforce actions such as creating a case, creating a lead, looking up an order, or adding a case comment to an existing case. To kickstart conversational experiences, the template also includes intent data.
- **[Learn About the Template Bot: Welcome Dialogs](https://help.salesforce.com/s/articleView?id=service.bots_service_template_welcome.htm&release=264.0.0&type=5)**  
    Learn about how the bot kicks off the conversation and guides the end user towards common tasks.
- **[Learn About the Template Bot: Connect with Sales](https://help.salesforce.com/s/articleView?id=service.bots_service_template_sales.htm&release=264.0.0&type=5)**  
    Build a bot to capture end user information and create a lead record.
- **[Learn About the Template Bot: Report an Issue](https://help.salesforce.com/s/articleView?id=service.bots_service_template_report_issue.htm&release=264.0.0&type=5)**  
    You can create cases from bot conversations using the Report an issue dialog and the Create Case dialog.
- **[Learn About the Template Bot: Check Issue Status](https://help.salesforce.com/s/articleView?id=service.bots_service_template_check_issue.htm&release=264.0.0&type=5)**  
    The bot uses dialogs such as Check the status of an existing issue, Case look up, Case found, Case not found, and Add case comment to check the status of a case and add a case comment.
- **[Learn About the Template Bot: Check Order Status](https://help.salesforce.com/s/articleView?id=service.bots_service_template_check_order.htm&release=264.0.0&type=5)**  
    Automate order lookups using the Check the status of an order, Order look up, Order found, and Order not found dialogs.
- **[Learn About the Template Bot: Gather Info from User](https://help.salesforce.com/s/articleView?id=service.bots_service_template_gather_info.htm&release=264.0.0&type=5)**  
    Use one dialog to capture end user information. Build a dialog one time and share across multiple dialogs.
- **[Learn About the Template Bot: Supporting Dialogs](https://help.salesforce.com/s/articleView?id=service.bots_service_template_supporting_dialogs.htm&release=264.0.0&type=5)**  
    Bots work best with supporting dialogs that help create a great customer experience. Learn about key dialogs: Agent Transfer, Anything else, Clear Memory, Confused, and End Chat. Explore intent data used for exact matching.