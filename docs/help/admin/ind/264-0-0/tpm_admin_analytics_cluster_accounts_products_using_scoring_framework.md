---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea7002e1b8c2cf37828d06a531e58b9ab8c603c6d4b954af9b84655ae3e1209c
title: Cluster Accounts and Product Categories by Using Scoring Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_cluster_accounts_products_using_scoring_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_cluster_accounts_products_using_scoring_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 204625ef066accf9a234ee503c1ecc3ad19b1338a11805d14f5a2ef929ffbdc8
description: Use the Scoring Framework to cluster accounts and product categories by sales patterns, improving Baseline Model forecast accuracy without manual selection.
products:
  - Consumer Goods
release: "264"
---
# Cluster Accounts and Product Categories by Using Scoring Framework

Use the Scoring Framework to cluster accounts and product categories by sales patterns, improving Baseline Model forecast accuracy without manual selection.

### Required Editions

In Trade Promotion Optimization (TPO), segment sales data by historical patterns to form meaningful clusters for training prediction models. Use the Scoring Framework to configure a CRM Analytics app for clustering accounts and product categories.

Clustering enhances the Baseline Model’s effectiveness in forecasting baseline sales by grouping products with similar sales volume and variance. This data segmentation results in more accurate and stable forecasts and eliminates the need to manually select accounts and products before installing the TPO Baseline App.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_clustering.htm&release=264.0.0&type=5)**  
    Before configuring the app, assign permission sets to administrators and users and activate CRM Analytics and the Scoring Framework.
- **[Create a CRM Analytics Template Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_clustering_app.htm&release=264.0.0&type=5)**  
    To cluster the accounts and product categories, create a CRM Analytics template configuration in Scoring Framework with Clustering template configuration type.
- **[CRM Analytics App Assets](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_clustering_app_assets.htm&release=264.0.0&type=5)**  
    The CRM Analytics app that you create to cluster the accounts and product categories contains a preconfigured recipe that generates the dataset. Use the Account Clustering Insights dashboard to get insights into the account and product clusters.