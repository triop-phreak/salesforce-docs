---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe88f34f8f22d77e941e770ffb879eac979c8e29a0ae651f45cf4458ed5f4f7e
title: Evaluate How Well Your Bots Understand Your Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_model_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_model_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9c4f9dbefad6b38e35c6f5aa6889b367d4a2ea4ebb73348007ad567ed792965
description: The Model Management page shows metrics on the quality of your bot’s intent model and individual intent details. Use the information to fine-tune intents and improve how well your bot understands your customers.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Evaluate How Well Your Bots Understand Your Customers

The Model Management page shows metrics on the quality of your bot’s intent model and individual intent details. Use the information to fine-tune intents and improve how well your bot understands your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71663e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71663e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71663e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

Your bot is only as good as the data that you feed it. To ensure Bot quality, we recommend visiting the Model Management menu often. Our models rate intents based on an F1 Score, which is a statistical term that shows how accurate the model is at predicting correctly.

The F1 score is defined from 0 through 1, with 1 being the highest possible score. The higher your intent’s F1 score, the more likely that the bot predicts correctly every time it has a conversation. F1 scores combine two metrics:

- Precision—the number of correct positive results divided by the number of total positive results
- Recall—the number of positive results divided by the number of total expected results

To improve your intent’s F1 score, we provided recommendations on the Model Management Page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note If your model pre-dates the F1 score integration in Einstein Bots, the model requires a rebuild to integrate your data into the new score. In that case, a prompt indicates the need for a rebuild.

1. From the Bot Builder menu, click **Model Management**.
2. To view intent model metrics, display the **Model** tab.
    
    ![An image of the new model management dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_model_management.png)
3. To view the recommendations, click an intent name.
    
    ![An image of the recommendations per intent.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_model_intent.png)
    
    Adding utterances and clarifying intents are great ways to improve F1 scores. It’s also important to frequently integrate new customer data from conversation transcripts to keep the bot current. A minimum of 20 utterances is required to build the model, but more utterances make the model more accurate.
4. To act on the recommendations provided, click **Edit Intent** to go to the intent details for that dialog.
    
    To visualize the accuracy of your intent model, you can use the [Einstein Intent Assessor](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000G5qvaUAB) AppExchange tool.
5. To view model performance in other languages, click **Download Model Metrics**. Bots with multiple languages have both aggregated metrics and language-specific metrics.

- **[Test Multiple Intent Predictions](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_predictions_bulk.htm&release=264.0.0&type=5)**  
    Evaluate how accurately your bot predicts intents by testing multiple utterances in bulk instead of one at a time. This method helps assess intent accuracy and identify gaps in intent configuration. Bulk testing helps identify misclassified utterances and assess overall model performance by using prediction metrics. Previously, testing utterances required manual, one-by-one validation. Bulk testing streamlines the process by analyzing large datasets and returning a consolidated prediction summary.