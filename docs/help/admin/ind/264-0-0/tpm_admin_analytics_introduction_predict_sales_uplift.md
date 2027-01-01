---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbce79d08e65ed3707830bbbc2fbfed72d24d4c3edffdf3ec8b281172e641ce4
title: Set Up CRM Analytics to Predict Sales Uplift Volume
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_introduction_predict_sales_uplift.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_introduction_predict_sales_uplift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e12251c7bb84770a296bffae69f3b5ad92d887348c19ae40005565d6c9b0c8c2
description: Get sales uplift predictions to gain insights into how specific promotion plans and KPIs impact sales by comparing them to your initial baseline sales forecast.
products:
  - Consumer Goods
release: "264"
---
# Set Up CRM Analytics to Predict Sales Uplift Volume

Get sales uplift predictions to gain insights into how specific promotion plans and KPIs impact sales by comparing them to your initial baseline sales forecast.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

In CRM Analytics, create an app for clustering based on external data to group your sales data effectively. Next, use the Forecast Baseline Sales Volume template to generate baseline sales unit forecasts. With these forecast baseline sales unit datasets, configure a Predict Sales Uplift Volume app that predicts the uplift volume.

- **[Cluster Accounts and Product Categories by Using Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_cluster_accounts_products_using_scoring_framework.htm&release=264.0.0&type=5)**  
    Use the Scoring Framework to cluster accounts and product categories by sales patterns, improving Baseline Model forecast accuracy without manual selection.
- **[Baseline Sales Volume Forecast by Using Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_introduction_baseline_forecast.htm&release=264.0.0&type=5)**  
    In Trade Promotion Optimization (TPO), the baseline sales volume forecast provides the expected sales or product performance without considering any promotional efforts. Use Scoring Framework to set up a CRM Analytics app for generating baseline sales volume forecasts for products.
- **[Sales Uplift Volume Predictions by Using Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_introduction_predict_uplift_app.htm&release=264.0.0&type=5)**  
    The Sales Uplift Volume Predictions app provides predictions on how specific promotion plans and key performance indicators (KPIs) affect sales by comparing them to the initial baseline sales forecast for products. Use the Scoring Framework to configure an app for predicting sales uplift volume.
- **[Writeback Forecasted Baseline Sales Units](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_introduction_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5)**  
    Build a CRM Analytics app from the Writeback Forecasted Baseline Sales Units template to write forecasted baseline sales values, units, and the uplift model ID back to Amazon S3.