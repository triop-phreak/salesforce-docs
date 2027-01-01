---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbff5018820045e8db22892fe81987aba3559d26b990ca6de3de3f8f37030a7a
title: Show AI Accelerator Card on Lightning Experience Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_add_ai_accelerator_card_to_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_add_ai_accelerator_card_to_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5daf35aa829ec7552f43198e6811c59614b35bc4761e085d41bf16ddff260b4
description: Use the AI Accelerator Card, a dynamic component, to view prediction scores and get recommendations on the next best action based on pre-configured AI models. This card integrates predictive models and provides insightful descriptions tailored to specific use cases. After your admin configures use cases on the AI Accelerator Setup page, define the fields for the scorecard component in the Lightning App Builder.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Show AI Accelerator Card on Lightning Experience Record Pages

Use the AI Accelerator Card, a dynamic component, to view prediction scores and get recommendations on the next best action based on pre-configured AI models. This card integrates predictive models and provides insightful descriptions tailored to specific use cases. After your admin configures use cases on the AI Accelerator Setup page, define the fields for the scorecard component in the Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6433e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6433e54 ">To create and save pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6433e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open a record page of the primary response object selected in the AI Accelerator Setup page.
2. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/ai_accelerator_gear_icon.png), and then select **Edit Page**.
3. In Lightning App Builder, drag the AI Accelerator Card component onto your preferred location on the page.
    
    The Einstein Predictions card appears on the page. Based on the use case definition the card can either be Einstein Predictions & NBA Recommendations or Einstein Predictions.
4. In the component’s configuration panel, perform these steps:
    1. In the **Title** field, enter a custom title for the prediction card.
    2. In the **Use Case Definition** field, select the use case whose predictions you want to embed in the page.
    3. In the **Use Case Model Name** field, select the model that you configured for your use case in the AI Accelerator Setup page.
        
        If you configured multiple models for your use case, select the model that best suits your requirements.
    4. To define the score displayed on the card, select a **Threshold Score** to set the limit and select a **Threshold Type** to indicate whether to show scores greater or less than the threshold value.
    5. In the **Strategy Source** field, select the source of the strategy that’s used to build the strategy.
    6. In the **Action Strategy** field, select the strategy that you want to show. The Action Strategy value is required to generate recommendations.
        
        The Action Strategy value is required to generate recommendations.
    7. Set Component Visibility. Adds filter conditions and logic to the component properties to enable [Dynamic Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&type=5&language=en_US).
5. Save your work, and then activate the page.

Users can view the predictions and NBA recommendations for the use case on the Lightning Experience record page in real time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)

Note The prediction card is customizable. You can choose to display only the prediction and hide the Recommendations and Top Prediction Factors tabs by editing the use case definition.