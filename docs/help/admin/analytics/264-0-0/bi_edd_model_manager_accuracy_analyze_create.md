---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 570e0d0012c6aadb2310603aea501de2f4c390b17345492566db607e56ecf9e4
title: Create the Accuracy Analytics App for a Prediction Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_accuracy_analyze_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_accuracy_analyze_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b58fa6c9136c75838062c39d741ab3282a40f8e57fb524f39b0a43dec03b3f15
description: To analyze accuracy for a prediction, you first set up Accuracy Analytics, which you use to analyze and display prediction accuracy.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create the Accuracy Analytics App for a Prediction Definition

To analyze accuracy for a prediction, you first set up Accuracy Analytics, which you use to analyze and display prediction accuracy.

**Prerequisites for Models and Prediction Definitions**

Before you set up Accuracy Analytics:

- Create the model.
- Deploy the model to a prediction definition. For instructions, see [Deploy Models](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy.htm&release=264.0.0&type=5 "Deploy a model so that you can use it to make predictions and improvements.").
- Use automated prediction writeback fields. For instructions, see [Configure Automated Prediction Writeback for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_prediction_field.htm&release=264.0.0&type=5 "Automated prediction writeback saves numeric prediction scores to a field in a Salesforce object. Using this feature requires that you deploy a model that outputs a numerical prediction (regression) or score (binary classification) and for which you can map all model fields back to Salesforce fields. You can use an existing AI Prediction field or create a custom field by specifying a label.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note All fields in the model must be mapped to fields in the Salesforce object. Mappings must be to the primary object (no mapping to features in child objects).
- Performance monitoring must be configured for the prediction definition. Configure the terminal state for your data.
- The prediction definition must have at least one active model. It can have multiple models. Scoring occurs when records in the associated Salesforce object are created and edited. For each prediction definition, only one model is used to score a record.

**Set Up the Accuracy Analytics App**

1. [View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5 "Manage a prediction definition and its associated models.") in Model Manager.
    
    If your prediction definition meets the prerequisites, you see the **Analyze Accuracy** button in the upper right corner of your screen. Click this button to create an app or open an existing app.
2. Click **Analyze Accuracy**.
    
    The Model Manager prompts you with details about the model:
    
    ![Details about the model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_accuracy_analyze_new.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79922e98">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79922e100">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e98 "><strong class="uicontrol">Deployed Object</strong></td>
                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e100 ">Salesforce object associated with this prediction definition.</td>
                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e98 "><strong class="uicontrol">Outcome Field</strong></td>
                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e100 ">Outcome field for the model.</td>
                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e98 "><strong class="uicontrol">Predicted
                      Field</strong></td>
                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e100 ">Prediction field used to store the prediction value.</td>
                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e98 "><strong class="uicontrol">Prediction Model Type</strong></td>
                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79922e100 ">
                    <p>One of the following values:</p>
                    <ul>
                      <li><strong class="uicontrol">Linear</strong> for numeric fields</li>
                      <li><strong class="uicontrol">Logistic</strong> for text fields (classification use
                        case)</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
3. Click **Continue**.
    
    The Model Manager displays progress while creating the Accuracy Analytics app and its associated dataset and data flow.
    
    ![Progress message, including status of app assets and how to get more information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_accuracy_analyze_progress.png)
    
    When finished, the Model Manager displays Accuracy Analytics with a dashboard, dataset, and dataflow.