---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9195245d50c8cd7f0e40a23aff49911a99af37650e7cdece2c2df2a0dd2bcd7b
title: Before You Begin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_before_begin_baseline_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_baseline_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff453b07711213ec5dc6b3be047755fcbf04ee3ba3062c5213340ea2c859de04
description: Before configuring the app, assign permission sets to administrators and users and activate CRM Analytics and the Scoring Framework.
products:
  - Consumer Goods
release: "264"
---
# Before You Begin

Before configuring the app, assign permission sets to administrators and users and activate CRM Analytics and the Scoring Framework.

Before you configure the app, complete these tasks:

- Assign admins the following permission sets:
    - UseTPMRevenuePrediction
    - TradePromotionMgmt
    - CG Analytics Admin
    - CRMA Admin
    - AI Accelerator User

- Assign users the permissions required to view the dashboard.
    - UseTPMRevenuePrediction
    - TradePromotionMgmt
    - CG Analytics User
    - CRMA User
    - AI Accelerator User

- Enable CRM Analytics.
- Enable Scoring Framework.
- Give the Analytics Cloud Integration User profile access to all fields in the app.

- **[Preparing and Uploading External Data](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_prepare_external_data_for_baseline_app.htm&release=264.0.0&type=5)**  
    Before configuring the Baseline Sales Volume Forecast app, prepare the external dataset and TPO Calendar as CSV files with the field names and formats the machine learning model requires.
- **[Input Entities and Fields](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_input_fields_forecast_baseline_app.htm&release=264.0.0&type=5)**  
    Input entities and fields in the Baseline Sales Volume Forecast app.

#### See Also

- [Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=xcloud.analytics_enable_tableau_crm.htm&type=5&language=en_US)
- [Enable Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.enable_scoring_framework.htm&type=5&language=en_US)
- [Set Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US)
- [Input Entities and Fields](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_input_fields_forecast_baseline_app.htm&release=264.0.0&type=5 "Input entities and fields in the Baseline Sales Volume Forecast app.")