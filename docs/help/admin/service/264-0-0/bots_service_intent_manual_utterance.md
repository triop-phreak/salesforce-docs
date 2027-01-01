---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43075626a77660bc406632c84e94ae16859aae9bd78b8d7bc03a323025c4dcca
title: Write Utterances for Einstein Bots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_intent_manual_utterance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_intent_manual_utterance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77edcb371416124e2cc57403d91e47b8c64dc2796c5cc78245606ef453c9a318
description: You can add utterances manually to any intent by typing them directly into the intent. Utterances added via intent sets and manually all count towards the total number of utterances.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Write Utterances for Einstein Bots

You can add utterances manually to any intent by typing them directly into the intent. Utterances added via intent sets and manually all count towards the total number of utterances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57648e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57648e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57648e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57648e57 ">To manage intent sets and bot training:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57648e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p>Manage Bots</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots Training Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, keep these rules in mind when writing utterances:

- Building an intent model with Einstein Bots is supported in the following languages: [Create a Bot for a Specific Language](https://help.salesforce.com/s/articleView?id=service.bots_service_language.htm&release=264.0.0&type=5 "Every Einstein Bot requires a primary language to be able to understand your end users. Defining a bot primary language helps with natural language processing (NLP) and named entity recognition (NER).").
- The minimum number of utterances required to use intent recognition varies by model.
    
    Einstein Bots offers two intent models, the original intent model and the cross-lingual intent model (beta). [Learn more about the models and the minimum requirements.](https://help.salesforce.com/s/articleView?id=service.bots_service_train_bot.htm&release=264.0.0&type=5 "Using Natural Language Processing (NLP) through intent management is uncharted territory for most admins. It’s important to remember that building bots is iterative - starting off with a small bot and then building it into a complex machine is part of the journey. As you gain feedback from your customers and review data, your bots grow in ways you have never expected!") Before you meet the minimum requirements, both models default to exact matching. After you meet the minimum requirements, you can turn on Einstein to use Natural Language Processing for the intent.
- Utterances over 250 characters are discarded.
- The more balanced your model, the better your model accuracy.
    
    In many cases, the more utterances, the more accurate your model. But keep in mind that too many or too few utterances can change the model output. The minimum number of utterances depends on the model you use, and the right number of utterances is unique to your model.
- Utterances must have variation in word length.
    
    The words must vary in length to capture the many different ways an end user could ask for something. Some end users could say “order status”, while others say, “I would like to check the status of my order”. A great way to create utterances is to ask your colleagues how they would say a phrase.
- Avoid adding utterances that are too similar.
    
    Also avoid adding the same utterance more than one time, as the model discards duplicate utterances.
- Special formatting for utterances isn’t necessary.
    
    Special text formatting, such as emoji, words in all uppercase, and punctuation aren’t included in the training process.
- Each utterance is clear and includes the activity that’s intended.
    
    Avoid utterances that have an ambiguous meaning. An intent-driven utterance follows this template to be descriptive:
    
    - Includes an actionable verb or task. For example: "play," "display," or "switch on/off."
    - Includes a specific entity or noun to be acted upon. For example: "Silicon Valley episode," "bank transactions", or "weather."

1. Navigate to the Bot Builder, and select the dialog you want to add utterances to the intent.
2. Under Utterances, type in your utterance, and click **Add**.
3. Repeat for another utterance.