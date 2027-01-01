---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99d8d0e023a2a6936dcd668994fcb1379cd70cd8f0fc7f45a17f9f2f3149e084
title: Reduce Bias in Einstein Bots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_bias.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_bias.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 147e7783f4890a540c16dc362d3bd3412dc4774483b87786c151728ec6c6e579
description: Reduce the amount of bias in your Einstein bot by revising your bot script and intent model. Use accessibility best practices and design by channel to create a great bot experience every time.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Reduce Bias in Einstein Bots

Reduce the amount of bias in your Einstein bot by revising your bot script and intent model. Use accessibility best practices and design by channel to create a great bot experience every time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When building your Einstein Bot, it’s important to think about unintentional built-in bias. The more the humans building the bot can reduce bias, the stronger the bot experience and the greater likelihood of customer retention. After the bot is launched, review the bot’s metrics regularly, and revise the bot as needed to decrease bias. Learn more about different types of bias on Trailhead: [Recognize Bias in Artificial Intelligence](https://trailhead.salesforce.com/content/learn/modules/responsible-creation-of-artificial-intelligence/recognize-bias-in-ai).

Here are some ways to reduce the risk of introducing bias into your bot.

## Build bots with your target audience in mind.

Teams run the risk of losing sight of the target audience if they go too wide or too narrow in implementation. For example, bots that are written generically to handle the widest range of audiences can lead to frustrating interactions for groups whose speaking patterns vary from the assumed standard dialect. Teams can also design too narrowly and use too much slang or jargon, which users can interpret as out of touch, or even on the verge of cultural appropriation.

Fine-tune your bot script by sharing it with stakeholders from your target audience and revising it based on their feedback. You can also learn more about the best ways to craft bot conversations by taking the [Conversation Design Trailhead](https://trailhead.salesforce.com/content/learn/modules/conversation-design) and hiring a conversation designer to review your work.

## Build a balanced and diverse intent model for accurate intent recognition.

Intent models with unbalanced data or a lack of diverse data can introduce bias if the bot moves the conversation with users in unexpected directions. Unbalanced data models favor the intent with more utterances, potentially leading to incorrect intent recognition and drop off. Bots that don’t understand the many ways to phrase an intent move into a confused state, which can frustrate the user.

Intent models are balanced by including roughly the same number of utterances for each intent. The minimum number of utterances varies by language, but in all cases more utterances result in a more accurate and repeatable intent recognition. You want your utterances to include many different ways to say your intent. Additionally, you want them to be varied across multiple dialects, slang, misspellings, and speech impairments to ensure that all audiences are included.

Many template bots in Einstein Bots come preloaded with balanced intent data for specific intents, but you can source your own through internal crowdsourcing or with a survey company. Make sure that the people that you ask to generate utterances for your intent model capture the makeup of your target audience. For example, build a bot for college students that reflects the audiences that are attending college, not just people between the ages of 18–24. Learn more about building a great intent model at [Use Intents to Understand your Customers](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&release=264.0.0&type=5 "Using Natural Language Processing (NLP) through intent management is uncharted territory for most admins. It’s important to remember that building bots is iterative - starting off with a small bot and then building it into a complex machine is part of the journey. As you gain feedback from your customers and review data, your bots grow in ways you have never expected!").

## Build a bot that considers accessibility and channel specifics.

Bots are designed to exist on a specific channel. Each major channel, including Chat, SMS, Facebook Messenger, WhatsApp, and Slack, has their own ways to make their channel accessible, so building a bot without researching these methods can lead to a poor final product. This issue is problematic when your bot deploys on more than one channel at a time.

We recommend that teams test their bots on the intended channel before deployment and turn on accessibility tools to confirm that the bot works for all customers. If a bot is deploying to multiple channels, it’s best to design the bot to fit the most restrictive channel. For instance, customers viewing a bot with a menu deployed on SMS must type their choice instead of clicking the menu item. In rare instances, the customization can be too different between channels to share one bot. In those cases, we recommend cloning the bot before customizing.