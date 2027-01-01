---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41a3bf7dc8ab366ad9b33f544b5bfd51045aaf951321dc07081ee16f5ebff44f
title: Before You Begin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_before_begin_clustering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_clustering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72b97a211b0af1491bd5feca859928499881970901c16ecae672025248532569
description: Before configuring the app, assign permission sets to administrators and users and activate CRM Analytics and the Scoring Framework.
products:
  - Consumer Goods
release: "264"
---
# Before You Begin

Before configuring the app, assign permission sets to administrators and users and activate CRM Analytics and the Scoring Framework.

Before you configure the app, complete these tasks:

- Assign admins these permission sets to create and manage the app:
    - UseTPMRevenuePrediction
    - TradePromotionMgmt
    - CG Analytics Admin
    - CRMA admin
    - AI Accelerator User

- Assign users these permissions required to view the dashboard.
    - UseTPMRevenuePrediction
    - TradePromotionMgmt
    - CG Analytics User
    - CRMA User
    - AI Accelerator User

- [Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=xcloud.analytics_enable_tableau_crm.htm&type=5&language=en_US).
- [Enable Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.enable_scoring_framework.htm&type=5&language=en_US).
- [Give the Analytics Cloud Integration User profile access](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US) to all fields in the app.

- **[Preparing and Uploading External Data](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_prepare_external_data_for_clustering.htm&release=264.0.0&type=5)**  
    Before configuring the Clustering app, prepare the external dataset and TPO Calendar as CSV files with the field names and formats the machine learning model requires to cluster accounts and categories.
- **[Input Entities and Fields](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_input_fields_clustering_app.htm&release=264.0.0&type=5)**  
    Input entities and fields in the Clustering app.