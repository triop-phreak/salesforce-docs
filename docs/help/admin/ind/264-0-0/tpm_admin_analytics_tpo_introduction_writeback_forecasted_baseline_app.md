---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a452dbb5e91f5fa424d3a49f098075465eebc38a686cb9b858cea62df3446698
title: Writeback Forecasted Baseline Sales Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_introduction_writeback_forecasted_baseline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_introduction_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c9ce23fb9a8884a6d777d0876be492ab592cfc9a0d7a5eaabbbd3cb1a138a8c
description: Build a CRM Analytics app from the Writeback Forecasted Baseline Sales Units template to write forecasted baseline sales values, units, and the uplift model ID back to Amazon S3.
products:
  - Consumer Goods
release: "264"
---
# Writeback Forecasted Baseline Sales Units

Build a CRM Analytics app from the Writeback Forecasted Baseline Sales Units template to write forecasted baseline sales values, units, and the uplift model ID back to Amazon S3.

### Required Editions

You can also use the same template to create the app that writes back the uplift prediction model ID and Forecasted Baseline Sales Units Dataset API Name.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5)**  
    Before configuring the Writeback Forecasted Baseline Sales Units app, complete the following prerequisites.
- **[Create a CRM Analytics Template Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5)**  
    Create a CRM Analytics app using the Writeback Forecasted Baseline Sales Units template.
- **[CRM Analytics App Assets](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_assets_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5)**  
    The CRM Analytics app that you created to write back forecasted baseline sales units contains preconfigured recipes that generate datasets.
- **[Configure Amazon S3](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_configure_amazon_s3.htm&release=264.0.0&type=5)**  
    Configure an Amazon S3 connection to write .csv data from CRM Analytics to a S3 bucket.