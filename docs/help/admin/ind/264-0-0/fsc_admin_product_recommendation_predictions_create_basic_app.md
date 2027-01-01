---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17c010e0b6250956041427fecb7a067a47c0759943c7bc7dcf9acf4adaf36128
title: Create an App With the Basic AI for Product Recommendations Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_product_recommendation_predictions_create_basic_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions_create_basic_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 064c0745383cb1b18fa614b47847d2340f006ec69eefc08642352caad761119c
description: With the Basic AI for Product Recommendations template, you can create an app that provides product purchases scores for customers.
products:
  - Financial Services
release: "264"
---
# Create an App With the Basic AI for Product Recommendations Template

With the Basic AI for Product Recommendations template, you can create an app that provides product purchases scores for customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr></tbody></table>

1. In Analytics Studio, click **Create**, and then select **App**.
2. Select the **Basic AI for Product Recommendations** template, and then click **Continue**.
3. Review the preview page, and then click **Continue**.
4. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce.
5. Perform a step.
    
    If the compatibility check fails, perform the instructions in the error message to resolve the issues, and then try to create the app again.
    
    If the compatibility check completes successfully, click **Looks good, next**.
6. Configure these settings in the next screen.
    1. Select the record types of accounts for which you want to predict the likelihood of churn.
    2. Select the record types of financial accounts related to the accounts for which you want to predict the likelihood of churn.
    3. Click **Looks good, next**.
7. Configure these settings in the next screen.
    1. Select account statuses that indicate that the account is active.
    2. Select financial account statuses that indicate that the financial account is active.
    3. Click **Looks good, next**.
8. Enter a name for your app, and then click **Create**.
    
    The process takes a few minutes.
9. To view your app after the process is completed, refresh the page.

This app runs preconfigured recipes to create feature, account snapshot, financial account snapshot, and predicted datasets, and three dashboards.