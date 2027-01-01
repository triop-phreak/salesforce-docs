---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84818feb549ee9da932aa3158c8094e42c44f1390b9bcfe32939d94d624c2dd0
title: Set Up SLA Breach Prediction for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_predictivmodel_slabreach.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_predictivmodel_slabreach.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae8031654ccea5efaf0c9231505eb5238091c4a337649935647843743debd429
description: Set up the SLA Breach Prediction model to forecast breach probabilities using machine learning and real-time data. Use the resulting risk scores to prioritize urgent tasks and improve service reliability.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up SLA Breach Prediction for IT Services

Set up the SLA Breach Prediction model to forecast breach probabilities using machine learning and real-time data. Use the resulting risk scores to prioritize urgent tasks and improve service reliability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Einstein for IT Services add-on, and AI Accelerator for IT Services add-on.</td></tr></tbody></table>

## Install the SLA Breach Prediction App

1. Set up Data Cloud.
2. From Setup, in the Quick Find box, enter templates, and select **Templates** under **Apps** | **Intelligent Apps**.
3. In the list of available templates, select the dropdown for SLA Breach Prediction, and then select **Create App**.
4. In the Data Space Name, select the default data space for the application installation, and click **Next**.
5. In the Training Duration field, enter the number of days of historical data to use for model training (default is 365 days), and click **Next**.
6. In the Select Features page, review and select the textual, numerical, and categorical variables relevant to your organization's data, then click **Next**.
7. In the Enter App Details page, provide an App Name, Description, and Log Level.
8. Click **Create** to begin the installation process.
    
    The App Install History page appears. The installation includes automated tasks for data transformation, model training, and scoring. Initial sla breach scores are saved to the Incident\_SLA\_Breach\_Score data model object (DMO).

## Create an AI Accelerator Use Case

To display breach predictions on a record page, you must configure an AI Accelerator Card.

1. From Setup, in the Quick Find box, enter AI Accelerator, and select **AI Accelerator**.
2. Click **New Use Case**.
3. In the Use case name box, enter a unique name, such as SLA Breach Prediction, and then select **Save**.
4. Click **Edit** for the new use case to configure its definition.
    
    In the Maximum Predictors box, enter the number of top predictors to display, such as 3.
5. To display predicted scores on a record page, link the prediction in Incident\_SLA\_Breach\_Score DMO to the Incident DMO.
6. In Use Case Model, select **Add Model** and add this information:
    
    Configure the remaining fields using this table:
    
    AI Accelerator Configuration by Record Type  
    | field | value |
    | --- | --- |
    | Prediction Platform | Einstein on Data Cloud |
    | Use Case Model Name | Incident SLA Breach Prediction test |
    | Predictions | Already generated |
    | Data Space | default data space that contains the input data model objects (DMOs) |
    | Score Field | Incident SLA Breach Scoring > Predicted Score > Predicted Score |
    | Reference Record Field | Incident > Incident Id > Incident Id |
    | Score Join Fields | Incident SLA Breach Scoring > Incident Id |
    | Reference Record Join Field | Incident > Incident Id |
    | Prediction Label Template | The predicted score is %%SCORE%% |
7. Save your changes.

## Add the AI Accelerator Card to Record Page

Configure the AI Accelerator component on the Incident page layout to provide IT teams with real-time SLA breach predictions and intelligent insights.

1. From the App Launcher, find and select **Incidents**.
2. From the Incidents page, open a record.
3. Click the **Setup** and select **Edit Page**.
4. In the Lightning App Builder, drag and drop the AI Accelerator Card component onto the page layout.
5. Select the component and configure its properties:
    
    - Title: Enter SLA Breach Score.
    - Use Case Definition: Select the SLA Breach Prediction use case created earlier.
    - Threshold Score: Enter the minimum score required for the prediction to appear (for example, if the minimum score is 5, records with an SLA breach prediction score below 5 aren't displayed).
6. Save your changes and then **Activate** the page.
    
    The AI Accelerator card now appears on the record page, displaying SLA breach predictions for incidents. Verify the card appears on an active incident record.