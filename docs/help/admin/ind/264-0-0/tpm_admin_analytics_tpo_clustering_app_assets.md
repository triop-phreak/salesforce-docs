---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a372e1db338d86307b899679999deb6a4cb4b334e42bea2b5cd7a5b7420ea9b3
title: CRM Analytics App Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_clustering_app_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_clustering_app_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c7a17877b8ffc311ec56b860874fb9a7fa50f0d583ec2fafc23c67f535f0e0c
description: The CRM Analytics app that you create to cluster the accounts and product categories contains a preconfigured recipe that generates the dataset. Use the Account Clustering Insights dashboard to get insights into the account and product clusters.
products:
  - Consumer Goods
release: "264"
---
# CRM Analytics App Assets

The CRM Analytics app that you create to cluster the accounts and product categories contains a preconfigured recipe that generates the dataset. Use the Account Clustering Insights dashboard to get insights into the account and product clusters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the TPM Revenue Prediction and Trade Promotion Management</td></tr></tbody></table>

## Recipe and Dataset

  
| RECIPE | DESCRIPTION | OUTPUT |
| --- | --- | --- |
| Clustering\_Category\_Full\_Recipe | This recipe enhances the Customers' ERP dataset by integrating Standard Objects to aggregate data at the Account Category level. Then, it clusters the account categories into a specified number of clusters as selected by the user, producing the final clustered dataset. | Cluster\_Category\_Level\_Final\_DS |

## Account Clustering Insights Dashboard

Use the Account Clustering Insights Dashboard to analyze account clusters in detail based on sales volume, clusters, and products. Gain a comprehensive overview of total clusters and account-product combinations, and assess the impact of each cluster on various measures.

- **[Account Cluster Insights Dashboard](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_cluster_insights_dashboard.htm&release=264.0.0&type=5)**  
    Use the Account Cluster Insights dashboard to analyze cluster performance based on sales volume metrics. Assess the impact of the volume and metrics on overall sales and view detailed summaries, including account-cluster relationships and key performance indicators.