---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b17da7c331bfa36b58a72b3dbf105a60867d17d48c6c35d96c2dc12a0e52d4e6
title: Creating, Storing, and Managing Intent Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_intent_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_intent_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5c76b434b9264b81787038c431026850c5c0a181c8a0115afd5cd63bbe81150
description: "Bots have two sets of data: the data around events and the data around intents. Event data refers to the things that happen inside bot conversations. Intent data refers to the data used to train the model so your bot understands your customers. To create a robust bot, you must have a strategy for handling both data sets."
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Creating, Storing, and Managing Intent Data

Bots have two sets of data: the data around events and the data around intents. Event data refers to the things that happen inside bot conversations. Intent data refers to the data used to train the model so your bot understands your customers. To create a robust bot, you must have a strategy for handling both data sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55531e55">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55531e55 ">To build and manage Einstein Bots:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55531e55 ">
            <p>Customize Application</p>
            <p>OR</p>
            <p>Modify Metadata</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Manage Bots</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55531e55 ">To manage intent sets and bot training:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55531e55 ">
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

Intent data contains utterances, or phrases, that tell the bot what the customer wants. For instance, there are many ways that someone could ask to speak to a service rep: “Transfer me to an agent”, “I need to speak to a human”, or simply “Agent”. The more utterances you add to an intent, the more likely the bot is able to make a correct decision.

It’s important that you have a balanced intent model. A minimum of 20 utterances is required to build the model, but more utterances make the model more accurate. We also recommend that any intent included in the model roughly includes the same number of utterances as the other intents.

Create a strategy for intent data management as your bot grows. A good strategy includes a path for testing and adding new intents and utterances within a sandbox to try out changes. The reason is that adding more utterances and intents to a live bot affects the customer experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Intents can be shared across versions of the same bot.

- **[Import Intent Data to a Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_import_bot.htm&release=264.0.0&type=5)**  
    Importing Intent Data is a simple way to add utterances into your bot. You can only upload intent data to dialogs with Intent Enabled, which creates an intent name to relate to the utterances.
- **[Import Intent Data to an Einstein Intent Set](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_import_set.htm&release=264.0.0&type=5)**  
    You can use Einstein Intent Sets to move utterances and entities between Salesforce orgs.
- **[Export Intent Data for Einstein Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_export.htm&release=264.0.0&type=5)**  
    You can export bot intent data using the Data Loader and the Intent Utterance object.
- **[Update an Active Einstein Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_upgrade.htm&release=264.0.0&type=5)**  
    Your NLP bot is more effective when you update it regularly to react to the latest customer interactions. You can rebuild your active bot’s intent model and automatically go live with the updated model as soon as the build is complete. Or you can build and test your new model in a sandbox with change sets.
- **[Source New Utterances with Intent Sets](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_sets.htm&release=264.0.0&type=5)**  
    You can use Einstein Intent Sets to add many utterances to intents at one time. Intent sets can be shared across orgs to quickly assign utterances to intents.
- **[Manage Intent Data in Einstein Intent Sets](https://help.salesforce.com/s/articleView?id=service.bots_service_manage_intent_sets.htm&release=264.0.0&type=5)**  
    Learn how to use bulk actions in Einstein Intent Sets to move utterances, assign languages, or delete utterances.
- **[Write Utterances for Einstein Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_manual_utterance.htm&release=264.0.0&type=5)**  
    You can add utterances manually to any intent by typing them directly into the intent. Utterances added via intent sets and manually all count towards the total number of utterances.
- **[Improve Intent Matching Quality with Bot Training](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_training.htm&release=264.0.0&type=5)**  
    Help your bot improve its conversation quality with Bot Training. Bot Training, shows you the intent that the bot identified from an utterance. Then you can tell your bot if it was right, or you can correct the bot if it was wrong.
- **[Share Your Intent Model Externally (Beta)](https://help.salesforce.com/s/articleView?id=service.bots_service_external_sharing.htm&release=264.0.0&type=5)**  
    You can easily share your intent model with external Einstein.ai orgs. Use shared models to classify intent on other external datasets.
- **[Delete a Dialog with Intent Enabled](https://help.salesforce.com/s/articleView?id=service.bots_service_delete_dialog_intent.htm&release=264.0.0&type=5)**  
    Before you delete a dialog with intent enabled, you must first remove any intent sets from the dialog. Otherwise, an intent set can become “stuck” to the deleted dialog, so that the intent set is no longer visible and can’t be used in a different dialog. You don’t need to remove utterances you’ve added manually.