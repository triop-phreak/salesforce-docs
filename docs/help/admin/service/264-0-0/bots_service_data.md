---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde494cb7ad23282e66c9caa9a1e12018e9e800397e74d625adb725df1755b5e
title: Einstein Bots and Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd566b81ee53ca56764d2ef36b4996591ac1075f3ceed8e23fe96b91483f4206
description: "Einstein Bots includes two types of data: event data and intent data. Intent data, the data bots use to decide between intents, is discussed in Intent Management. Event data shows the details of actual bot conversations. You can use event data to create reports on trends, drill down into sessions to identify errors at the source, and use versioning to seamlessly update your bot."
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Einstein Bots and Your Data

Einstein Bots includes two types of data: event data and intent data. Intent data, the data bots use to decide between intents, is discussed in Intent Management. Event data shows the details of actual bot conversations. You can use event data to create reports on trends, drill down into sessions to identify errors at the source, and use versioning to seamlessly update your bot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Hierarchy of Bot Event Data

Einstein Bots are structured in a way that is easy for Admins to understand. Like Flows, Bots follow a simple hierarchy:

![A visualization of the levels of bot data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_data_levels.png)

The bot stores different types of data at the Bot Name level versus the Bot Version level. At the Bot Name level, the following data is available:

- Bot Name: The bot name listed on the Bot Overview page.
- Bot API Name: The API name associated with this bot when it was created.
- Bot Description: A short description of the bot. The description is created in the Wizard and can be edited on the Bot Overview page.
- [Channel Association](https://help.salesforce.com/s/articleView?id=service.bots_service_deploy_to_channels.htm&release=264.0.0&type=5 "Einstein Bots can connect to many different end points, expanding the ways that you can deliver bots to your customers. Use the Connections section to view and add standard channels to your bot, or to connect standard and enhanced bots to the Einstein Bots API. To manage routing for enhanced bots, use Omni-Channel flows."): The channel name assigned to this bot on the Bot Overview Page.
- [Entities](https://help.salesforce.com/s/articleView?id=service.bots_service_whats_an_entity.htm&release=264.0.0&type=5 "An entity represents a type of data that you want to collect from a customer. We provide the following system entities: Boolean, Currency, Date, DateTime, Email Address, Number, Object (standard or custom), Phone Number, and Text."): The type of data that you want to collect from a customer.
- Local Intents & Utterances: The utterances used to train this particular bot.
- Intent Sets: groups of common utterances used to train intents over multiple bots.

At the Bot Version level, different data is stored. A team can have multiple versions of a bot, but only one active version at a time.

- Bot Language: The primary language assigned to the bot version in the Wizard.
- Bot Response Delay: The amount of time assigned to the bot to wait in between responses. This setting is on the Bot Overview page.
- Log Conversations: The setting defined on the Bot Overview Page that instructs the bot to log all conversations.
- Bot User: The profile attached to the bot. By default, the profile is the Basic Chatbot User, but if the bot requires access to more objects, create and assign a custom profile.
- [Dialogs](https://help.salesforce.com/s/articleView?id=service.bots_service_dialog_about.htm&release=264.0.0&type=5 "A dialog is the workhorse of your bot’s interaction with your customer."): The dialogs inside the bot. In the Builder, dialogs are in the Dialogs menu.
- [Variables](https://help.salesforce.com/s/articleView?id=service.bots_service_whats_a_variable.htm&release=264.0.0&type=5 "A variable is a container that stores a specific piece of data collected from the customer or output from Salesforce. Since variables are containers of information, they can be used within dialog actions as both inputs and outputs and can be inserted as part of the text in messages."): The variables assigned to the bot. Variables are in the Variables section of the Bot Builder.

## Reporting on Bot Event Data

- You can use report types to build bot event data into reports. Bot event data can be built into reports by creating custom report types on the Conversation Definition object.
- The entities that you can use inside report types are in the [Bot Data Reference Guide](https://help.salesforce.com/s/articleView?id=service.bots_service_data_reference.htm&release=264.0.0&type=5 "A list of bot objects, events, and fields to use when you troubleshoot, develop, or build Einstein Bots.").
- Bot session data is available through standard reports. You can add more data such as chat transcripts, messaging sessions, and bot event logs with access to CRM Analytics.

## Bot Session & Event Data Limitations

- An intent set can only be assigned to a single bot intent at a time.
- To move the intent set to another dialog, you can remove the original connection on the Dialog Intent page and then reconnect it to the new dialog.
- Before you delete a dialog, remove the intent set. If you delete a dialog with an attached intent set, that intent set remains assigned to that dialog.
- Due to high volume, bot event and session data are only stored for 7 days. You can download this data or copy it to another object for longer storage.
- Turn off the Log Conversation Data setting on the Bot Overview page if you have concerns about the bot capturing personal identifying information (PII) of your customers.

## Deleting Bot Event Data

Deleting data at the Bot Version level can have unintended ramifications on the data model. For instance, if a dialog is assigned to an intent set in Version 1 of the Bot and then in Version 2 the dialog is deleted, the intent is still attached to the bot. To back out a dialog intent set from a bot, remove the intent set from the dialog by clicking ![An image of the edit arrow for an intent set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_data_intent_arrow.png) next to the intent set and clicking Delete. Once removed, the dialog can be deleted and the intent set can be used elsewhere.

- **[Bot Data Reference Guide](https://help.salesforce.com/s/articleView?id=service.bots_service_data_reference.htm&release=264.0.0&type=5)**  
    A list of bot objects, events, and fields to use when you troubleshoot, develop, or build Einstein Bots.