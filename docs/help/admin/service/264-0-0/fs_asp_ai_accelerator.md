---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf92692bf9ef52b878a797339e24a84280b0a5ada76d94a298db57ac25a93450
title: Moderate Access to AI Accelerator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asp_ai_accelerator.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asp_ai_accelerator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3ca6e689159aa8a872ef19dc350bdba22343bdf32de2e54fd1c6aed8bb30e82
description: Assign the AI Accelerator permission set to let mobile users access Asset Service Prediction.
products:
  - Field Service
release: "264"
---
# Moderate Access to AI Accelerator

Assign the AI Accelerator permission set to let mobile users access Asset Service Prediction.

## Set Up Use Case Definition for Work Order on the Asset

1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
2. Click **New Use Case**.
3. For the **Use Case Name**, enter ASP WO On Asset, and then click **Save**.
4. Click **Edit**, and then update the use case definition with these values, and click **Save**.
    1. **Recommendation Source**: None (required)
    2. **Other Fields**: optional
5. Under Use Case Model, click **Add Model**. This link is enabled when a BDT implementing a model with a predict node is activated in the org.
6. Enter these field values, and then click **Save**.
    1. **Prediction Platform**: EINSTEIN ON DATA CLOUD.
    2. **Model**: Asset Service Action Scoring/<model name in the org>.
    3. **Score Field**: Prediction Score/ <scoring field from Scoring DMO>.
    4. **Input Fields**: **REPAIR TYPE**: Next Potential Asset Service Type, **NUMBER OF DAYS**: Days Until Next Potential Asset Repair
    5. **Reference Record Field**: Asset Id (Based on where the card is rendered the object ID is chosen.)
    6. **Field Sort Preference**: **Prediction Score**: Descending, **Created Date**: Ascending
    7. **Prediction Label Template**: Based on this asset's history, %%REPAIR TYPE%% may occur in the next %%NUMBER OF DAYS%% days. Chance of occurrence: %%SCORE%% %.
7. Click **Save**.

## Set Up Use Case Definition for Work Order on the Work Order

1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
2. Click **New Use Case**.
3. For the **Use Case Name**, enter ASP WO On Asset, and then click **Save**.
4. Click **Edit**, and then update the use case definition with these values, and click **Save**.
    1. **Recommendation Source**: None (required)
    2. **Other Fields**: Leave empty.
5. Under **Use Case Model**, click **Add Model**. This link is enabled when a BDT implementing a model with a predict node is activated in the org.
6. Enter these field values, and then click **Save**.
    1. **Prediction Platform**: EINSTEIN ON DATA CLOUD.
    2. **Model**: Asset Service Action Scoring/<model name in the org>.
    3. **Score Field**: Prediction Score/ <scoring field from Scoring DMO>.
    4. **Input Fields**: **REPAIR TYPE**: Next Potential Asset Service Type, **NUMBER OF DAYS**: Days Until Next Potential Asset Repair
    5. **Reference Record Field**: Asset Id (Based on where the card is rendered the object ID is chosen.)
    6. **Field Sort Preference**: **Prediction Score**: Descending, **Created Date**: Ascending
    7. **Prediction Label Template**: Based on this asset's history, %%REPAIR TYPE%% may occur in the next %%NUMBER OF DAYS%% days. Chance of occurrence: %%SCORE%% %.
7. Click **Save**. You don't need to configure the Use Case Field Mapping and Model Feature Extractor sections.
    
    ![work\_order\_in\_ai accelerator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/asp_new_model.png)

## Configure Prediction Card

The prediction card shows the probability of an asset needing work done. To show predictions on a Lightning Experience page, add the Einstein Predictions Using AI Accelerator Lightning App Builder component to the Asset and Work Order record pages.

1. Open the record page of the object selected in the AI Accelerator Setup page.
2. Click the gear, and then select **Edit Page**.
3. In Lightning App Builder, drag the **Einstein Predictions Using AI Accelerator** component onto your preferred location on the page.
4. In the component’s configuration panel, update these settings. Note that the threshold score isn't available in the Salesforce Field Service mobile app, but you can still see the prediction card.
    1. **Use Case Definition**: For the asset page, enter ASP WO On Asset. For the work order page, enter ASP WO On WO.
    2. **Prediction Definition**: Asset Service Action Scoring/ <Model in your org>
    3. **Threshold Score**: 0
    4. **Threshold Type**: Greater Than
5. Save the settings, and then activate the page.
6. To view the predictions for the use case in real time, open the Asset record page.

## Moderate Access to AI Accelerator

Assign the AI Accelerator permission set to let mobile users access Asset Service Prediction.