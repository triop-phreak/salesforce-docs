---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a56e183fd8f48dd90a530ac4aea70824ce15d5b1733fbb299ad501db672eaf5
title: Sales Uplift Volume Predictions by Using Scoring Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_introduction_predict_uplift_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_introduction_predict_uplift_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb32a860fbf9006598717dd317b6c0c645e2f05f951b9a471180c9566c123639
description: The Sales Uplift Volume Predictions app provides predictions on how specific promotion plans and key performance indicators (KPIs) affect sales by comparing them to the initial baseline sales forecast for products. Use the Scoring Framework to configure an app for predicting sales uplift volume.
products:
  - Consumer Goods
release: "264"
---
# Sales Uplift Volume Predictions by Using Scoring Framework

The Sales Uplift Volume Predictions app provides predictions on how specific promotion plans and key performance indicators (KPIs) affect sales by comparing them to the initial baseline sales forecast for products. Use the Scoring Framework to configure an app for predicting sales uplift volume.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Ensure you verify the supported cardinality for your prediction model. The supported cardinality impacts the number of unique products and accounts that can be included in the model. For more information, see [High Cardinality Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_cardinality.htm&type=5&language=en_US).

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_predict_uplift_app.htm&release=264.0.0&type=5)**  
    Before configuring the Sales Uplift Volume Prediction app, complete the following prerequisites.
- **[Create a CRM Analytics Template Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_predict_uplift_app.htm&release=264.0.0&type=5)**  
    Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions on the sales uplift volume.
- **[CRM Analytics App Assets](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_assets_predict_uplift_app.htm&release=264.0.0&type=5)**  
    The CRM Analytics app that you created to predict sales uplift volume contains preconfigured recipes that generate datasets and a model.