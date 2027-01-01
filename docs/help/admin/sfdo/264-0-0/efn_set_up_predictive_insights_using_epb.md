---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f9ed8c4acb731b9ee72f7e3cc29adb382c343a6c3c5eaae1a4cc9f5d9896afe
title: Set up Predictive Insights using EPB
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/efn_set_up_predictive_insights_using_epb.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.efn_set_up_predictive_insights_using_epb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50c4e1ea2863784228ea3b6773d5cd28c208d34293c072cdea825909e93da4d0
description: Configure Einstein for Nonprofits to generate and display predictive insights using Einstein Prediction Builder (EPB).
products:
  - Nonprofit
release: "264"
---
# Set up Predictive Insights using EPB

Configure Einstein for Nonprofits to generate and display predictive insights using Einstein Prediction Builder (EPB).

## Configure Predictive Insights

Ensure that user-level and object-level permissions are configured for Einstein Prediction Builder (EPB).

Predictive scores are generated for your data in three stages: labeling, training, and scoring.

**Labeling**

Labeling starts automatically as soon as Einstein for Nonprofits installs. The Train Models? window pops-up after labeling is complete.

1. Navigate to the Einstein for Nonprofits app.
2. Click **Get Started** from the landing page.
3. Click the **Train Models** button on the Train Models? window.
    
    - The Train Models? window might not be visible immediately. You can see it after Einstein for Nonprofits has completed preparing your data for model training.
    - You must click the **Train Models** button to train the models for your org. Otherwise you will be prompted to do so repeatedly and won’t be able to generate predictions.
    - This action schedules a new Apex job which needs to be completed prior to the models displaying on EPB. The jobs are queued and might take some time to complete depending on which other processes are running in your org at that time.

**Training**

Training adds information to the models at the org level to help predict one-time donors, recurring donors and top donors.

1. Click the Einstein Platform tile to check if the models in EPB are in Pending state.
2. Wait for the models to transition to the Ready for Review state.
    
    - If the models failed because there is [insufficient data with less than 400 rows](https://help.salesforce.com/s/articleview?id=sales.custom_ai_prediction_builder_considerations.htm&type=5), then use [Backup Models](https://help.salesforce.com/s/articleView?id=sfdo.efn_predictive_insights_using_backup_models.htm&release=264.0.0&type=5 "Learn how Einstein for Nonprofits uses Backup Models to generate predictive insights for your org.") to generate predictive insights instead.​
    - ​The models continue to display a ​Model Failed​ status until the batch jobs are successfully run again, even if additional data is added. By default these jobs remain in a failed state for 1 month.

**Scoring**

Scoring adds percentile probability scores to each individual Contact record.

1. Select Enable from the drop-down menu for each model in EPB to turn on scoring. It might take up to 24 hours for scores to be displayed on individual Contact cards. You can’t generate predictions until models are trained.
2. Learn about [the required edition and permissions](https://help.salesforce.com/s/articleview?id=sales.custom_ai_prediction_builder.htm&type=5) and [considerations for setting up EPB](https://help.salesforce.com/s/articleview?id=sales.custom_ai_prediction_builder_considerations.htm&type=5) to add intelligence to your apps.

You can [edit EPB predictions](https://help.salesforce.com/s/articleview?id=sales.custom_ai_prediction_builder_edit.htm&type=5) after they are live. However, editing a prediction isn't recommended because the edits are overwritten at the time of the next release.

## Display Predictive Insights

Einstein for Nonprofits generates predictions about the likelihood to become a first time donor and the likelihood to become a recurring donor for all constituents. However, we only generate predictions about the likelihood to become a top donor for those constituents who have donated in the last three years.

You can view predictive insights on the EPB dashboard or on the constituent’s Contact cards:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-einstein_for_nonprofits-264-0-0-production-enus/a977ea03-f402-4e9d-a248-f37b5563fdea/images/icon_note.png)

Note If a score is generated and then predictions are disabled, the prediction still persists on the Contact card. The likelihood of the insights being stale is high.

- View the results on the [Einstein Prediction Builder scorecard](https://help.salesforce.com/s/articleview?id=sales.custom_ai_prediction_builder_scorecard.htm&type=5) after your prediction finishes building.
- View predictive insight percent probability scores on each constituent’s Contact card. Modify the page layout for the Contact object to show these scores by using Custom Lightning Web Components.