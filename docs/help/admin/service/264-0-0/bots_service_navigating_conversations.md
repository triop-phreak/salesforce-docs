---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e86bfb531713485b3736b1c71648a6815a8e2b00c4b8f894a67160f8a6224928
title: Navigating Bot Conversations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_navigating_conversations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_navigating_conversations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c745d1c92e22b242b809c5b338cd398ed1ede23ed11622490b0cc69ba10f495b
description: To build a more efficient bot, learn about how its parts work, such as the Confused dialog, conversation repair, transfers, and intent management. Understanding the order of operation also helps you troubleshoot your bot.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Navigating Bot Conversations

To build a more efficient bot, learn about how its parts work, such as the Confused dialog, conversation repair, transfers, and intent management. Understanding the order of operation also helps you troubleshoot your bot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important Article Answers for Einstein Bots retires on September 30, 2026. After this date, bots using Article Answers will no longer deliver content from your knowledge base. See [Article Answers for Einstein Bots Retirement](https://help.salesforce.com/s/articleView?id=005134861&type=1&language=en_US). To continue delivering knowledge content from your knowledge base and avoid disruption after Article Answers retires, consider transitioning to [Generative Knowledge Answers](https://help.salesforce.com/s/articleView?id=service.bots_service_action_knowledge.htm&release=264.0.0&type=5 "Integrate generative AI into your enhanced bot with the Generative Knowledge Answers. When a customer asks your bot a question, Generative Knowledge Answers uses the Answer Questions with Knowledge agent action to search for relevant information in your knowledge base. It then generates a conversational response.").

## Free Text Processing

Customers can send free text to a bot at any point of the conversation. The bot processes the text in this order.

1. If the text input matches a menu option label or button, the bot moves to that menu option or button. The match isn’t case-sensitive.
2. [Intent recognition](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&release=264.0.0&type=5 "Using Natural Language Processing (NLP) through intent management is uncharted territory for most admins. It’s important to remember that building bots is iterative - starting off with a small bot and then building it into a complex machine is part of the journey. As you gain feedback from your customers and review data, your bots grow in ways you have never expected!"): If intent is enabled, the bot looks for an exact match. If no exact match is found, it attempts to match the free text to an intent. If the bot is confident that the text is a match to a specific intent, it redirects to that intent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note Successful, repeatable intent matches rely on balanced and robust intent models. If the model is unbalanced, your bot transfers to an unintended intent. Use the [Bot Event Logs](https://help.salesforce.com/s/articleView?id=service.bots_service_events_log.htm&release=264.0.0&type=5 "Bots are an integrated product—they include Bot features, input from Chat and Messaging channels, and they work together with Apex and Flows. A great way to get started is to learn how to use the Event Logs to troubleshoot.") to identify when an intent match occurred inside a conversation and review the [Intent Management](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&release=264.0.0&type=5 "Using Natural Language Processing (NLP) through intent management is uncharted territory for most admins. It’s important to remember that building bots is iterative - starting off with a small bot and then building it into a complex machine is part of the journey. As you gain feedback from your customers and review data, your bots grow in ways you have never expected!") section to better understand how to build a successful model.
3. If the bot has [Article Answers](https://help.salesforce.com/s/articleView?id=service.bots_service_article_answers.htm&release=264.0.0&type=5 "Use Article Answers to create a powerful FAQ-based bot from your Lightning Knowledge base. Article Answers combines machine learning and traditional search to accurately process complicated customer inputs, including common typos, slang, and multiple questions. Then it serves up relevant fields from your knowledge articles directly in the conversation. You can adjust Article Answers to fit your company’s voice, and you can display a subset of your knowledge articles via knowledge data categories. Plus, prebuilt feedback capturing with event logging collects article feedback from your users in real time.") or [Generative Knowledge Answers](https://help.salesforce.com/s/articleView?id=service.bots_service_action_knowledge.htm&release=264.0.0&type=5 "Integrate generative AI into your enhanced bot with the Generative Knowledge Answers. When a customer asks your bot a question, Generative Knowledge Answers uses the Answer Questions with Knowledge agent action to search for relevant information in your knowledge base. It then generates a conversational response."), the bot redirects to the associated intent.
4. [Confused Dialog](https://help.salesforce.com/s/articleView?id=service.bots_service_system_bot_dialog.htm&release=264.0.0&type=5 "Einstein Bots are built for conversation. To make setup a breeze, some of the most common dialogs are included with each new bot. These dialogs allow you to quickly transfer conversations to a service rep, or gracefully end a chat. You can customize each message to your company’s voice and tone."): If the text input doesn’t match any of the above, the bot moves to the Confused dialog. The confused dialog sends a message and then returns to the start of the dialog step where the bot became confused.
    1. If the text input matches a menu option label or button, the bot moves to that menu option or button. The match isn’t case-sensitive.
    2. [Intent Recognition](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&release=264.0.0&type=5 "Using Natural Language Processing (NLP) through intent management is uncharted territory for most admins. It’s important to remember that building bots is iterative - starting off with a small bot and then building it into a complex machine is part of the journey. As you gain feedback from your customers and review data, your bots grow in ways you have never expected!"): If intent is enabled, the bot reviews the free text and redirects to the intent if the bot is confident that the text is a match to a specific intent.
        
        The bot first searches for an exact match by intent and then checks the intent model. For example, if intent is enabled on the Transfer dialog and has utterances, the bot checks for an exact match when a customer enters “Transfer me to an agent”. If no exact match is found, the bot checks for an intent match. Then the bot finds the relevant intent and redirects to the Transfer dialog.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
        
        Note Successful, repeatable intent matches rely on balanced and robust intent models. If the model is unbalanced, your bot transfers to an unintended intent. Use the [Bot Event Logs](https://help.salesforce.com/s/articleView?id=service.bots_service_events_log.htm&release=264.0.0&type=5 "Bots are an integrated product—they include Bot features, input from Chat and Messaging channels, and they work together with Apex and Flows. A great way to get started is to learn how to use the Event Logs to troubleshoot.") to identify when an intent match occurred inside a conversation and review the [Intent Management](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&release=264.0.0&type=5 "Using Natural Language Processing (NLP) through intent management is uncharted territory for most admins. It’s important to remember that building bots is iterative - starting off with a small bot and then building it into a complex machine is part of the journey. As you gain feedback from your customers and review data, your bots grow in ways you have never expected!") section to better understand how to build a successful model.
    3. If the bot has Article Answers or the Answer Questions with Knowledge copilot action, the bot redirects to the associated intent.
    4. [Confused Dialog](https://help.salesforce.com/s/articleView?id=service.bots_service_system_bot_dialog.htm&release=264.0.0&type=5 "Einstein Bots are built for conversation. To make setup a breeze, some of the most common dialogs are included with each new bot. These dialogs allow you to quickly transfer conversations to a service rep, or gracefully end a chat. You can customize each message to your company’s voice and tone."): If the text input doesn’t match any of the above, the bot moves to the Confused dialog. The confused dialog sends a message and then returns to the start of the dialog step where the bot became confused.
        
        The bot skips the Next Steps section inside the Confused dialog. Instead, the bot returns to the beginning of the original dialog. If the bot is confused within a question step, the bot follows the question step order.

## Dialog Processing

Dialogs work differently depending on whether intent is enabled in the bot.

Each dialog has a Next Step section at the end of it that contains these action options.

- Wait for customer input: The default Next Step action of a new dialog. The bot waits for your customer to send a message, then attempts to match the text to an intent.
- Show a menu: A menu that contains other bot dialogs. The bot shows the menu to your customer and then redirects to the selected dialog.
- Start another dialog: A one-way redirect to another bot dialog.
- Transfer to an agent: Transfers the customer to the queue defined in the Chat Button or Channel Name. You can review the connections assigned to the bot on the Bot Overview page.

When using [dialog action steps](https://help.salesforce.com/s/articleView?id=service.bots_service_setup_dialog_action.htm&release=264.0.0&type=5 "Use Action steps to run autolaunched flows and send emails. Action steps let your bot use Apex to create, read, update, or delete Salesforce objects, retrieve data and display it, and retrieve external data from a third-party API. Add a goal to a dialog to evaluate how well your bot is helping your customers."), keep these considerations in mind.

- In dialogs, messages are sent after the bot processes the entire dialog, regardless of the order of actions in the dialog. For example, when an Apex execution is after a message in a dialog action step, the message is sent after the Apex execution.
- When you add a pause to a flow, the bot doesn’t pause and wait for an event to resume the flow. The bot continues with the outputs that come out of the flow invocation until the flow is paused.
- To use the Object Search action step, the bot user must be a custom user with access to the searched objects. For example, to search Knowledge objects, the bot user must have Knowledge User enabled. To expand your bot’s capabilities, see [Add a Custom Bot User](https://help.salesforce.com/s/articleView?id=service.bots_service_add_profile.htm&release=264.0.0&type=5 "Expand a bot’s capabilities with a Custom Chatbot User. By default, each bot is assigned to the Basic Chatbot User. If you want a bot to use features or objects that require additional permissions, assign it to a custom user.").
- The Object Search action step supports these standard objects: Account, Case, Contact, Campaign, Contract, Knowledge, Lead, Opportunity, Order, Task.
- The Object Search action step supports these standard field types: Auto-Number, Birthday, Boolean, Content, Currency (including Currency ISO Code), Date, DateTime, Double, Due Date, Email, Entity ID, Enums (dynamic, static), Fax, Integer, Long, Multi-line Text, Percent, Phone Number, Record Type, String Plus Clob (text only), Text, URL
- The Object Search action step doesn’t support rich text, long text, or text area field types.
- Object Search for Knowledge objects is supported for Lightning Knowledge only.
- To define strict scenarios in which you want the bot to search for knowledge articles, use Object search for Knowledge objects. To detect questions and automatically generate conversational answers based on information in your knowledge base, consider using [Generative Knowledge Answers](https://help.salesforce.com/s/articleView?id=service.bots_service_action_knowledge.htm&release=264.0.0&type=5 "Integrate generative AI into your enhanced bot with the Generative Knowledge Answers. When a customer asks your bot a question, Generative Knowledge Answers uses the Answer Questions with Knowledge agent action to search for relevant information in your knowledge base. It then generates a conversational response.").

[Dialog question steps](https://help.salesforce.com/s/articleView?id=service.bots_service_using_dialog_question.htm&release=264.0.0&type=5 "Question steps allow bots to ask the customer questions, receive data from the customer, and inform the bot about what action to take next.") follow this specific order.

1. Named Entity Recognition (NER): The bot checks if the free text is recognizable as the entity data type defined in the Entity Name field.
    
    Recognize and save from customer input: If checked, the bot reviews the free text that triggered the intent originally for an entity match and skips the question if a match is found. Example: If a customer says “I’d like to check on order 12345”, the bot skips the question asking for the order number and saves it to the Order Number variable.
2. [Intent Recognition](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&release=264.0.0&type=5 "Using Natural Language Processing (NLP) through intent management is uncharted territory for most admins. It’s important to remember that building bots is iterative - starting off with a small bot and then building it into a complex machine is part of the journey. As you gain feedback from your customers and review data, your bots grow in ways you have never expected!"): If NER fails and intent is enabled, the bot reviews the free text and redirects to an intent.
3. [Conversation Repair](https://help.salesforce.com/s/articleView?id=service.bots_service_setup_dialog_question_text.htm&release=264.0.0&type=5 "Use a Question step to gather information from your customers using text input."): If NER and Intent Recognition both fail, or if Intent Recognition isn’t enabled, the bot executes any Conversation Repair messages defined in the question.
    
    The bot delivers up to two repair attempts, and then follows the setting defined in What Should the Bot Do Next. The bot can repeat the original question and repair attempts until the variable is filled, or move to the next dialog step without filling the variable.
4. [Confused Dialog](https://help.salesforce.com/s/articleView?id=service.bots_service_system_bot_dialog.htm&release=264.0.0&type=5 "Einstein Bots are built for conversation. To make setup a breeze, some of the most common dialogs are included with each new bot. These dialogs allow you to quickly transfer conversations to a service rep, or gracefully end a chat. You can customize each message to your company’s voice and tone."): If no entity or intent is recognized, and Conversation Repair isn’t configured, the bot calls the Confused dialog. Then the bot returns to the start of the last dialog step.

These actions exist within [dialog rule steps](https://help.salesforce.com/s/articleView?id=service.bots_service_setup_dialog_rule.htm&release=264.0.0&type=5 "Use rules to specify the conditions that start any of these actions: call a dialog from within the current dialog, redirect to a different dialog, clear a variable value, transfer to a service rep, and set a variable. Use rules to send targeted messages to your customers with Conditional Messaging. Rule conditions are optional.").

- Call Dialog: Call dialogs act as a loop. The bot returns to the calling dialog after the call is complete. These dialog steps retain the context of the conversation. Call Dialogs are ideal in use cases that require reusing dialogs in a conversation, such as user authentication and collecting user feedback.
    - When a dialog is called from a Call dialog, the Next Step section at the end of the dialog isn’t triggered.
    - We recommend no more than five Call Dialogs in a chain.
    - If Redirect to Dialog is invoked in a Call Dialog, the Call Dialog chain ends and the Redirect to Dialog continues.
    - If an intent is detected, the Call Dialog chain ends and the dialog associated with the intent is started.
- Clear Variable Value: Removes the value of a variable.
    - If the bot runs through a dialog multiple times within one conversation, we recommend that you add a clear variable value in the first dialog rule step of that dialog.
    - If Clear Variable Value isn’t used, the bot retains the old value and moves on to the next dialog step. Because the variable is already filled, any question that uses that variable is skipped.
        
        ![Add a Clear Variable Value rule before a frequently asked question in a conversation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_rule_clear_variable.png)
- End Chat: Ends the bot conversation.
- Redirect to Dialog: Redirects are a one-way transfer to another dialog. Use redirects when you want to branch the bot conversation based on conditions in the conversation. For example, a bot collecting RSVPs can branch to different messages depending on a customer’s response.
- Send a Message: Sends a message to the customer. This rule action is useful for providing directed messaging based on a customer’s input.
- Set Conversation Language: Sets the language the bot uses with the end user based on a variable.
- Set Routing Type: Routes the chat session to a specialized queue that you define as a context variable.
- Set Variable: Sets the contents of a context variable into a user-defined variable.
- Transfer: Transfers a chat session to a service rep or queue. To complete the transfer, set a context value, such as a Queue ID.