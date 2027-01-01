---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36d942f2b1c08fce08657ceb9a735a67f468d0249cd70c53dd820e13d944a2fc
title: Lead and Opportunity Conversion Predictions by Using Scoring Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scoring_framework_lead_and_opportunity_conversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scoring_framework_lead_and_opportunity_conversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f98428d17bb2d5400fe4e7bb9e68553940f52b7fe934cfc2f77d667623de37cb
description: Use Scoring Framework to get predictions about leads that are likely to convert to opportunities or accounts and about opportunities that are likely to convert to accounts.
products:
  - Automotive
release: "264"
---
# Lead and Opportunity Conversion Predictions by Using Scoring Framework

Use Scoring Framework to get predictions about leads that are likely to convert to opportunities or accounts and about opportunities that are likely to convert to accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Lightning Experience where Automotive Cloud, CRM Analytics for Automotive Cloud, AI Accelerator, and Scoring Framework are enabled.</td></tr></tbody></table>

To get predictions, create a CRM Analytics template configuration in Scoring Framework with Lead Conversion Score (Automotive Cloud) or Opportunity to Account Conversion Score (Automotive Cloud) as the template configuration type.

- For a CRM Analytics template configuration with the Lead Conversion Score (Automotive Cloud) template configuration type, if you want to define a predefined target variable, select either **Leads Have Converted Into Accounts** or **Leads Have Converted Into Opportunities**.
- For a CRM Analytics template configuration with the Opportunity to Account Conversion Score (Automotive Cloud) template configuration type, if you want to define a predefined target variable, select **Opportunities Have Converted Into Accounts**.

- **[Create a CRM Analytics Template Configuration](https://help.salesforce.com/s/articleView?id=ind.auto_create_configuration_to_predict_lead_opportunity_conversion.htm&release=264.0.0&type=5)**  
    Configure a template by using Scoring Framework to install a CRM Analytics app that predicts lead and opportunity conversion likelihood.
- **[CRM Analytics App Assets](https://help.salesforce.com/s/articleView?id=ind.auto_analytics_app_assets_opportunity_lead_score_predictions.htm&release=264.0.0&type=5)**  
    The CRM Analytics app that you created to predict leads and opportunities contains preconfigured recipes that generate datasets and a model.

#### See Also

- [_Salesforce Help_: Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&type=5&language=en_US)