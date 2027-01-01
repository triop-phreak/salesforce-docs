---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f019867951176c08c8cca904ee730d9108d6ff9ea986457b5bbb02a4e840277b
title: Create an App to Generate Feedback Management and Sentiment Insight Features for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_retail_banking_customer_churn_predictions_create_app_feedback_management_sentiment_insights_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_retail_banking_customer_churn_predictions_create_app_feedback_management_sentiment_insights_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bc394a8421c970478a62be9f70fd22172a213cecab05a2de2c3231c9e5a7aa0
description: Use the Feedback Management & Sentiment Insights Features template to create an app that runs recipes to generate example and prediction sets. The example and prediction sets are created based on your customers’ account and contact data, their responses to customer satisfaction (CSAT) and Net Promoter Score (NPS) survey questions, and the sentiment behind their responses.
products:
  - Financial Services
release: "264"
---
# Create an App to Generate Feedback Management and Sentiment Insight Features for Retail Banking

Use the Feedback Management & Sentiment Insights Features template to create an app that runs recipes to generate example and prediction sets. The example and prediction sets are created based on your customers’ account and contact data, their responses to customer satisfaction (CSAT) and Net Promoter Score (NPS) survey questions, and the sentiment behind their responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Feedback Management features are available with the Feedback Management - Starter license or the Feedback Management - Growth license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sentiment Insights features are available with the Feedback Management - Starter license or the Feedback Management - Growth license, and the Sentiment Insights license.</td></tr></tbody></table>

1. In Analytics Studio, click **Create**, and then select **App**.
2. Select the **Feedback Management & Sentiment Insights Features** template, and then click **Continue**.
3. Review the preview page, and then click **Continue**.
4. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce.
5. Review the compatibility check results.
    
    If the compatibility check fails, perform the instructions in the error message to resolve the issues, and then try to create the app again.
    
    If the compatibility check completes successfully, click **Looks good, next**.
6. Select the number of days for which you want to predict the likelihood of customer churn.
7. Enter a name for your app, and then click **Create**.
    
    The process takes a few minutes.
8. To view your app after the process is completed, refresh the page.
9. To view the generated dataset, open the app, and click **Datasets**.

The app runs preconfigured recipes to generate example and prediction sets containing Feedback Management and Sentiment Insights features.