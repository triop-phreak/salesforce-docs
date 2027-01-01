---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 461e785ff638d3b1e26f20cb164f64524acb582d3fce5d6ec1740ab9e1f6cd12
title: Turn On Disambiguation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_disambiguation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_disambiguation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b58f6d1e4b3fde23867d9092e51c89a8a8820aa48c92ff781e93ba1625f5d10
description: The Disambiguation dialog helps your bot better understand your customers when they enter text. Instead of moving directly to the Confused dialog, the bot reviews the text and offers a few dialogs that the customer likely means.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Turn On Disambiguation

The Disambiguation dialog helps your bot better understand your customers when they enter text. Instead of moving directly to the Confused dialog, the bot reviews the text and offers a few dialogs that the customer likely means.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65844e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65844e64 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65844e64 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Before turning on disambiguation for your bot, [turn on the cross-lingual intent model](https://help.salesforce.com/s/articleView?id=service.bots_service_cross_lingual_intent_enable.htm&release=264.0.0&type=5 "Use the cross-lingual intent model to get a unified view of intent performance for all the languages defined for a bot. The model allows you to test utterances in any supported language, before or after adding the language to your model. Plus, you can train your model on as little as one utterance per language.").

Because the Disambiguation dialog is a system dialog, you can’t remove it from the bot after it's added.

1. In the Bot Builder, select **Overview** from the Bot Builder menu.
2. In the Settings section, edit the Intent Enhancements panel. Then enable **Use Disambiguation with this bot**. To save your changes, click ![Save icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_save_checkmark.png).
3. To rebuild your bot’s model, select the Model Management menu and then click **Build Model**.
    
    After the model is done rebuilding, you see the Disambiguation dialog in the Dialog menu.

Optionally, add repair attempts to the Disambiguation dialog. In the dialog, click the question dialog step. Then click **Add Repair Attempt**. To configure repair attempts, see [Set Up a Dialog Question Step with Text Responses](https://help.salesforce.com/s/articleView?id=service.bots_service_setup_dialog_question_text.htm&release=264.0.0&type=5 "Use a Question step to gather information from your customers using text input.").