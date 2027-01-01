---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18876da914dd74e8a97c6bf58085ccbf1dfcbf1f7d8c4dfee301b869d220fb30
title: Baseline Sales Volume Forecast by Using Scoring Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_introduction_baseline_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_introduction_baseline_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69366b5ba6926095dceb60419e2632ad8e7fe06f0be673c39f37ec1bb318606f
description: In Trade Promotion Optimization (TPO), the baseline sales volume forecast provides the expected sales or product performance without considering any promotional efforts. Use Scoring Framework to set up a CRM Analytics app for generating baseline sales volume forecasts for products.
products:
  - Consumer Goods
release: "264"
---
# Baseline Sales Volume Forecast by Using Scoring Framework

In Trade Promotion Optimization (TPO), the baseline sales volume forecast provides the expected sales or product performance without considering any promotional efforts. Use Scoring Framework to set up a CRM Analytics app for generating baseline sales volume forecasts for products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Ensure you verify the supported cardinality for your prediction model. The supported cardinality impacts the number of unique products and accounts that can be included in the model. For more information, see [High Cardinality Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_cardinality.htm&type=5&language=en_US).

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_baseline_forecast.htm&release=264.0.0&type=5)**  
    Before configuring the app, assign permission sets to administrators and users and activate CRM Analytics and the Scoring Framework.
- **[Create a CRM Analytics Template Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_forecast_baseline_app.htm&release=264.0.0&type=5)**  
    To get the forecast volume of baseline sales, create a CRM Analytics template configuration in Scoring Framework with Forecast Baseline Sales Volume (Trade Promotion Optimization) template configuration type.
- **[Apply Security Predicate to Your Datasets](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_apply_security_predicate.htm&release=264.0.0&type=5)**  
    Apply security predicates to the relevant datasets by using Product Manager entity to restrict the users' access only to the products and customers assigned to them.
- **[CRM Analytics App Assets](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_baseline_app_assets.htm&release=264.0.0&type=5)**  
    The CRM Analytics app that you create to forecast baseline sales volume contains preconfigured recipes that generate datasets and a model. Use the dashboard to get insights into the forecasted baseline sales.