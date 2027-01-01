---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0274227c1784546f2ef2317ead23fd2c2aec4fbf293d16d63cc2f0cd96cdb1a
title: Show Real-Time Predictions and Next Best Action Recommendations by Using AI Accelerator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_ai_accelerator_for_data_cloud_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_ai_accelerator_for_data_cloud_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1039f07c4352e78f722512ecc3ec1984677bb6a4409c6079fa03d6d05df688
description: Show prediction scores, suggestions and insights about prediction scores, and Next Best Action recommendations for your batch and real-time use cases by creating an AI Accelerator use case. Customize the configuration of the AI Accelerator use case by defining your own feature extraction settings and Einstein Discovery model. You can create an AI Accelerator use case only if you’ve trained and deployed the model for a template configuration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Show Real-Time Predictions and Next Best Action Recommendations by Using AI Accelerator

Show prediction scores, suggestions and insights about prediction scores, and Next Best Action recommendations for your batch and real-time use cases by creating an AI Accelerator use case. Customize the configuration of the AI Accelerator use case by defining your own feature extraction settings and Einstein Discovery model. You can create an AI Accelerator use case only if you’ve trained and deployed the model for a template configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2335e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2335e54 ">To set up a Data Cloud template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2335e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

Before you create an AI Accelerator use case for any template configuration with the train and deploy model, make sure that AI Accelerator is enabled.

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Use AI Accelerator, click **Set Up**.
4. To create an AI Accelerator use case, click **Yes**.
    
    An AI Accelerator use case is created with the default configuration of Batch Input as the feature input type, Einstein Discovery as the prediction platform, 3 as the maximum insights and suggestions, and 5 as the suggestion impact percentage. NBA recommendations, and saving of computed features and prediction results are disabled.
5. To continue to define the template configuration, click **Save & Continue**.
    
    To return to the Scoring Framework Setup page, save your changes.