---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adef07796fb9cd7f37daed3b8d5769a100b42a801a95dfcd20ee0c3c1c888d24
title: Set Up Major Incident Prediction for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_predictivmodel_majrincdnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_predictivmodel_majrincdnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90432dc000181d56604b89c423916d590499739a80ccf41fe5d345aac6d797c5
description: Set up the Major Incident Prediction model to forecast escalation risks by analyzing real-time data and historical patterns. Use the resulting risk scores to initiate response protocols early and reduce business impact.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Major Incident Prediction for IT Services

Set up the Major Incident Prediction model to forecast escalation risks by analyzing real-time data and historical patterns. Use the resulting risk scores to initiate response protocols early and reduce business impact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Einstein for IT Services add-on, and AI Accelerator for IT Services add-on.</td></tr></tbody></table>

## Install the Major Incident Prediction App

1. From Setup, in the Quick Find box, enter templates, and select **Templates** under **Apps** | **Intelligent Apps**.
2. In the list of available templates, select the dropdown for Major Incident Prediction, and then select **Create App**.
3. In the Data Space Name, select the default data space for the application installation, and click **Next**.
4. In the Training Duration field, enter the number of days of historical data to use for model training (default is 365 days), and click **Next**.
5. In the Select Features page, review and select the textual, numerical, and categorical variables relevant to your organization's data, then click **Next**.
6. In the Enter App Details page, provide an App Name, Description, and Log Level.
7. Click **Create** to begin the installation process.
    
    The App Install History page appears. The installation includes automated tasks for data transformation, model training, and scoring. Initial major incident prediction scores are saved to the mi\_pred\_dmo.

## Create an AI Accelerator Use Case

To display major incident predictions on an incident record page, you must configure an AI Accelerator Card.

1. From Setup, in the Quick Find box, enter AI Accelerator, and select **AI Accelerator**.
2. Click **New Use Case**.
3. In the use case name box, enter a unique name, such as Major Incident Prediction, and then select **Save**.
4. Click **Edit** for the new use case to configure its definition.
5. To display predicted scores in the UI, link the prediction in the mi\_pred\_dmo to the Incident DMO.
6. In Use Case Model, select **Add Model** and add this information:
    
    Configure the remaining fields using this table:
    
    AI Accelerator Configuration by Record Type  
    | field | value |
    | --- | --- |
    | Prediction Platform | Einstein on Data Cloud |
    | Use Case Model Name | Major Incident Prediction |
    | Predictions | Already generated |
    | Data Space | default |
    | Score Field | mi\_preds\_dmo\_\_dlm.IsMajorIncident\_prediction\_\_c |
    | Reference Record Field | mi\_preds\_dmo\_\_dlm.Id\_\_c |
    | Prediction Label Template | The predicted score is %%SCORE%% |
7. Save your changes.

## Add the AI Accelerator Card to the Incident Page

Configure the AI Accelerator component on the Incident page layout to provide IT teams with real-time major incident predictions and intelligent insights.

1. From the App Launcher, find and select **Incidents**.
2. From the Incidents page, open an incident record.
3. Click the **Setup** and select **Edit Page**.
4. In the Lightning App Builder, drag and drop the AI Accelerator Card component onto the page layout.
5. Select the component and configure its properties:
    
    - Title: Enter Major Incident Score.
    - Use Case Definition: Select the major incident prediction use case created earlier.
    - Threshold Score: Enter the minimum score required for the prediction to appear. (for example, Set a threshold score, such as 75, to define when an incident is flagged for escalation. If an incident score exceeds this threshold, the score appears on the record page, but no action is triggered).
6. Save your changes and then **Activate** the page.
    
    The AI Accelerator card now appears on the record page, displaying major incident predictions for incidents. Verify the card appears on an active incident record.