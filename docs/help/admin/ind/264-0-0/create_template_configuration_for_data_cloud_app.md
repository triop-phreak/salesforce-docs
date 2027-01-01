---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4813b6035c3a916dcc6333251452b5c8c4d8a3cd167db83ef28bab68cf70bcf5
title: Create a Data Cloud Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_template_configuration_for_data_cloud_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_template_configuration_for_data_cloud_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70fb63a452a3558ab7ed69c34dfa2e37f1d8a40b2687b63ef4f025e63345c747
description: Create a Data Cloud template configuration to generate prediction scores for your use case. The template configuration creates a Data Cloud app, an Einstein Discovery model, and preconfigured recipes based on the settings defined in the template configuration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Data Cloud Template Configuration

Create a Data Cloud template configuration to generate prediction scores for your use case. The template configuration creates a Data Cloud app, an Einstein Discovery model, and preconfigured recipes based on the settings defined in the template configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2747e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2747e54 ">To create a Data Cloud template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2747e54 ">Scoring Framework Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2747e54 ">To install a Data Cloud app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2747e54 ">Manage Data Cloud Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. In the New Template Configuration card, click ![Create CRM Analytics template configuration button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/create_template_configuration_icon.png).
3. Select the template configuration type that’s relevant for your scoring use case.
4. Enter a unique label for the template configuration.
    
    The API name of the template configuration is automatically populated based on the label and can’t be edited.
5. Select whether you want to only train or want to train and deploy the Einstein Discovery model for your use case.
    
    The Einstein Discovery model is a part of the Data Cloud app that’s created based on the template configuration. You can validate the input features and prediction accuracy of your model by only training it. You can then train and deploy the model.
6. If needed, enter a description for the template configuration.
    
    The template configuration’s description appears on the template configuration’s card on the Scoring Framework Setup page.
7. Do one of these:
    - To create the template configuration and then to continue to define it, click **Save & Continue**.
    - To stop creating the template configuration and return to the Scoring Framework Setup page, click **Back**.