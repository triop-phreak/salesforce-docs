---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71afaf537cb11087b22295c13a23de155142da9282e63cad69af2e691c58a434
title: Show Real-Time Predictions and Next Best Action Recommendations by Using AI Accelerator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_ai_accelerator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_ai_accelerator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f111992f8d0056e2acc0439a5583fc65d7cc75e1883c63c676ff49de404825f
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4242e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4242e57 ">To set up a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4242e57 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

Before you create an AI Accelerator use case for any template configuration with the Train and deploy model mode, make sure that AI Accelerator is enabled.

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Use AI Accelerator, click **Set Up**.
4. To create an AI Accelerator use case, click **Yes**.
    
    An AI Accelerator use case is created with the default configuration of Batch Input as the feature input type, Einstein Discovery as the prediction platform, 3 as the maximum insights and suggestions, and 5 as the suggestion impact percentage. NBA recommendations, and saving of computed features and prediction results is disabled.
5. To continue defining the template configuration, click **Save & Continue**.
    
    You can also save your changes and return to the Scoring Framework Setup page.

#### See Also

- [Configure Your Use Case](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_configure_usecases.htm&release=264.0.0&type=5 "Select machine learning models and configure feature extractors for use cases. Save computed features and prediction results in records.")