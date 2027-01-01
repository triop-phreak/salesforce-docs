---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ccd1ef3d82013f76e40cfc6d39f3a4b3f553a6189913de3f74385fe18e8180e
title: Generate Forecasts for Key Revenue Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_revenue_measures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39a9c106e19c88b90b0a6c3686a3ffd6690c1700f539c26459e5a8fdc274cbde
description: Extend the default Data Processing Engine templates that work with Advanced Account Forecasting to allow your users to view forecasts for key revenue measures. Help your account managers, regional managers, and financial analysts understand the key revenue measures to improve sales and manage gross margin percentage at a product level. View forecasts for revenue measures along with net profit and sales visibility at a product level and take the steps required to improve profitability.
products:
  - Manufacturing
release: "264"
---
# Generate Forecasts for Key Revenue Measures

Extend the default Data Processing Engine templates that work with Advanced Account Forecasting to allow your users to view forecasts for key revenue measures. Help your account managers, regional managers, and financial analysts understand the key revenue measures to improve sales and manage gross margin percentage at a product level. View forecasts for revenue measures along with net profit and sales visibility at a product level and take the steps required to improve profitability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

To set up revenue measures for Advanced Account Forecasting in your org, you must create and update various components, such as custom fields, Data Processing Engine definitions, and flows. To help you get started quickly, the Manufacturing Cloud Learning trial org includes all the components you need. Using this trial org, you can package all the components and then install the package into your Salesforce org.

To sign up for a Learning trial org, see [Create a Manufacturing Cloud Trial Org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").

## Get Started

- **[Create and Upload Packages for Advanced Account Forecast Revenue Measures](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_create_package.htm&release=264.0.0&type=5)**  
    Create and upload packages in your Learning trial org with the required assets for Advanced Account Forecast Revenue Measures.
- **[Install Packages for Advanced Account Forecast Revenue Measures](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_import_packages.htm&release=264.0.0&type=5)**  
    Install the packages that you created in your Learning trial org into your Salesforce org.
- **[Create the Forecast Set for Advanced Account Forecast Revenue Measures](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_create_forecast_set.htm&release=264.0.0&type=5)**  
    Create the provided Advanced Account Forecast Revenue Measure forecast set using a predefined flow.
- **[Configure the Forecast Set with DPE Definitions for Revenue Measures](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_configure_fs_dpe_definitions.htm&release=264.0.0&type=5)**  
    Configure the provided forecast set to use the Data Processing Engine (DPE) definitions for Advanced Account Forecast Revenue Measures.
- **[Activate the Forecast Set for Advanced Account Forecast Revenue Measures](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_activate_forecast_set.htm&release=264.0.0&type=5)**  
    Activate the provided forecast set for Advanced Account Forecast Revenue Measures.
- **[Run DPE Definitions Using Flows to Generate Forecasts for Key Revenue Measures](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_run_flows.htm&release=264.0.0&type=5)**  
    The Advanced Account Forecast Product Category package includes schedule-triggered flows and screen flows to run Data Processing Engine (DPE) definitions. You can customize these flows to run the DPE definitions to generate forecasts for key revenue measures.

#### See Also

- [Example: Analyze Product Cost and Profit Margins with Advanced Account Forecasting and Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.aaf_customize_dpe_revenue_metrics.htm&release=264.0.0&type=5 "A company wants to analyze the cost and profit margins of their products using account forecasts. However, the predefined measures available with Advanced Account Forecast Fact only help account managers view quantity and revenue-based metrics for their products from orders, opportunities, and sales agreements. Demand planners typically look at the cost of a product across accounts and also the profit margins for a specific account-product combination. Having visibility into the revenue and profit margins for future periods helps them plan their costing and discounting strategies for all accounts. In this example, we’ll see how you can add new measures for advanced account forecasts and use the Data Processing Engine to calculate the values for these custom measures.")