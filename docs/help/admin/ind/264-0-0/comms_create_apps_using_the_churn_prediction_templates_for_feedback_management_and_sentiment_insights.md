---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96bbae370a4edf5b4ebbaef800876cce662fe5dacb643b289b66485027559657
title: Create Apps Using the Churn Prediction Templates for Feedback Management and Sentiment Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_apps_using_the_churn_prediction_templates_for_feedback_management_and_sentiment_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_apps_using_the_churn_prediction_templates_for_feedback_management_and_sentiment_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e5697c5349f342afa2a8c1cacc557eb01ba9b9ef487c0f6a501e131603a4a3a
description: Get Feedback Management and Sentiment Insights data for contacts associated with your subscribers’ accounts, and consume this data to generate example and prediction datasets, activity dates, customer lifetime value datasets for training and scoring purposes, and the training trends dataset. Then create an Einstein Discovery model that’s used to predict subscriber churn.
products:
  - Communications
release: "264"
---
# Create Apps Using the Churn Prediction Templates for Feedback Management and Sentiment Insights

Get Feedback Management and Sentiment Insights data for contacts associated with your subscribers’ accounts, and consume this data to generate example and prediction datasets, activity dates, customer lifetime value datasets for training and scoring purposes, and the training trends dataset. Then create an Einstein Discovery model that’s used to predict subscriber churn.

## Run a Recipe to Get Feedback Management Data

Create an app using the Feedback Management Data for Predicting Customer Churn template to run a preconfigured recipe that generates Feedback Management and Sentiment Insights data. This data contains your subscribers’ responses to customer satisfaction (CSAT) and Net Promoter Score (NPS) survey questions and the sentiment behind their responses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note If your Salesforce org doesn’t have the Sentiment Insights license, only the Feedback Management data is generated.

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create** and then select **App**.
3. Search and select **Feedback Management Data for Predicting Customer Churn** and click **Continue**.
4. Review the app preview page and click **Continue**.
5. If you're asked whether to base your app on an existing app or to create an app, select **Create a brand new app**, and then click **Continue**.
    
    The Feedback Management Data for Predicting Customer Churn template runs a compatibility check against your instance to ensure that the app contains the data required to successfully create the app’s recipe and datasets.
    
    1. If the compatibility check fails, perform the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
6. Enter a name for your app, and then click **Create**.
    
    A status bar shows the app-creation status. The process takes a few minutes.
    
    To view your app after the process is completed, refresh the page.

The app runs a preconfigured recipe to generate the required Feedback Management dataset. To view the generated dataset, open the app and click **Datasets**.![Dataset details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/feedback_management_datasets.png)

SEE ALSO

[Connect and Sync Your Data to Tableau CRM](https://help.salesforce.com/s/articleView?id=sf.analytics.bi_integrate_connectors.htm&type=5&language=en_US)

## Run Recipes to Get Example and Prediction Data

Create an app using the Feedback Management and Subscriber Datasets for Predicting Customer Churn template to run preconfigured recipes that generate example and prediction datasets, activity dates, customer lifetime value datasets for training and scoring purposes, and the training trends dataset.

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create** and then select **App**.
3. Search and select **Feedback Management and Subscriber Datasets for Predicting Customer Churn** and click **Continue**.
4. Review the app preview page and click **Continue**.
5. If you're asked whether to base your app on an existing app or to create an app, select **Create a brand new app**, and then click **Continue**.
    
    The Feedback Management Data for Predicting Customer Churn template runs a compatibility check against your instance to ensure that the app contains the data required to successfully create the app’s recipes and datasets.
    
    1. If the compatibility check fails, perform the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
6. In the Subscriber Dataset field, select the dataset generated by the app created using the External Communications Data template or a CSV file.
    
    For more information about the app created using the External Communications Data template, see [Install the Churn Prediction Einstein Discovery Templates](https://help.salesforce.com/s/articleView?id=ind.comms_install_the_churn_prediction_einstein_discovery_templates.htm&release=264.0.0&type=5 "By using the churn-prediction app templates, you can sync external communications data and then consume the data to generate training or scoring datasets and predict churn.")
    
    For more information about subscription data uploaded in CSV format, see [Prepare Your External Data for Subscriber Churn Model](https://help.salesforce.com/s/articleView?id=ind.comms_prepare_your_external_data.htm&release=264.0.0&type=5 "To make sure that the factors in the churn model have the latest data, the service provider must update this data from the Billing and Rating system regularly (daily).")
7. Click **Looks good, next**.
8. In the Feedback Management Dataset field, select the dataset generated by the app created using the Feedback Management Data for Predicting Customer Churn template.
9. Enter a name for your app, and then click **Create**.
    
    A status bar shows the app-creation status. The process takes a few minutes.
    
    To view your app after the process is completed, refresh the page.

The app runs preconfigured recipes to generate example and prediction datasets, activity dates, customer lifetime value datasets for training and scoring purposes, and the training trends dataset. To view the generated datasets, open the app and click **Datasets**.![Dataset details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/view_generated_datasets.png)

## Create a Churn Prediction Model

Create an app using the Story for Predicting Customer Churn Using Feedback Management template to create an ED model that’s used to get customer churn predictions.

![Predicting Customer Churn story](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/story_for_predicting_customer_churn_using_feedback_management_details.png)

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create** and then select **App**.
3. Search and select **Story for Predicting Customer Churn Using Feedback Management** and click **Continue**.
4. Review the app preview page and click **Continue**.
5. If you're asked whether to base your app on an existing app or to create an app, select **Create a brand new app**, and then click **Continue**.
    
    The Story for Predicting Customer Churn Using Feedback Management template runs a compatibility check against your instance to ensure that the app contains the data required to successfully create the app’s model.
    
    1. If the compatibility check fails, perform the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
6. Select these datasets generated by the app that you created using the Feedback Management and Subscriber Datasets for Predicting Customer Churn template.
    
    - Example dataset
    - Prediction dataset
7. Click **Looks good, next**.
8. Enter a name for your app, and then click **Create**.
    
    A status bar shows the app-creation status. The process takes a few minutes.
    
    To view your app after the process is completed, refresh the page.

The app creates an Einstein Discovery model. To view the generated model, open the app and click **Models**.![View generated stories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/open_the_app_and_click_stories_to_view_the_generated_stories.png)

SEE ALSO

[About Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_intro.htm&type=5&language=en_US)