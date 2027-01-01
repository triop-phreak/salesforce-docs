---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 722367a9a020ac82b746f4820b65140fd8fa1d1dd8a2227d232ff405373863bc
title: Generate Forecasts Based on Opportunity Product Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_opptylineitemschedules_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 369e160d320c2c2be91a8ff47c3a6cda7ba5cda5f0a139f0306b62c3079ced4e
description: The Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app extends the default Data Processing Engine (DPE) templates to generate forecasts based on opportunity products schedules. With these forecasts, sales and finance teams can get better visibility into realized revenue on opportunities and potential opportunity quantity and revenue over time. They can create more informed sales timelines and plan their work better.
products:
  - Manufacturing
release: "264"
---
# Generate Forecasts Based on Opportunity Product Schedules

The Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app extends the default Data Processing Engine (DPE) templates to generate forecasts based on opportunity products schedules. With these forecasts, sales and finance teams can get better visibility into realized revenue on opportunities and potential opportunity quantity and revenue over time. They can create more informed sales timelines and plan their work better.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To get started with the prebuilt app, install the Advanced Account Forecasts with Opportunity Line Item Schedules package in your org and create a forecast set with the DPE templates. These DPE templates generate forecasts based on the schedule date of an opportunity product schedule, instead of closed dates of opportunities.

- **[Prerequisites for Using Advanced Account Forecasts with Opportunity Line Item Schedules Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_prerequisites.htm&release=264.0.0&type=5)**  
    Review these prerequisites before you deploy and use the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app.
- **[Install Advanced Account Forecasts with Opportunity Line Item Schedules Package](https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_package.htm&release=264.0.0&type=5)**  
    To configure and use the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app, first install the Advanced Account Forecasts with Opportunity Line Item Schedules unmanaged package in your Salesforce org. The package contains four Data Processing Engine (DPE) definition templates.
- **[Data Processing Engine Templates with Advanced Account Forecasts with Opportunity Line Item Schedules Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_dpe_list.htm&release=264.0.0&type=5)**  
    Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app comes with four Data Processing Engine (DPE) templates. You must clone the DPE templates to create and activate DPE definitions and use them in forecast sets.
- **[Create a Forecast Set for Advanced Account Forecasts with Opportunity Line Item Schedules Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_forecastset.htm&release=264.0.0&type=5)**  
    To generate forecasts based on opportunity line item schedules, specify the necessary forecasting configurations in a forecast set. You must specify the data processing engine definitions that come with the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app, create forecast dimensions and measures, and more.