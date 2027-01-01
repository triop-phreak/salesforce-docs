---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aa60ee970e1041768c6c3337757264615b826495f3e4b388cf818729b23a76c
title: Calculate Forecasts for Accounts in a Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_account_hierarchy_forecasting_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4311432e6bd18385d5d3461b2e046377c034331f240d2691730e11c7c4600b0f
description: Generate forecasts for all accounts in a hierarchy and see the rolled up forecast values at a parent account level. Use Data Processing Engine templates, custom fields, and a sample forecast set to calculate and roll over forecast for all child accounts and display the cumulative data at the parent account level. Empower your country managers, regional managers, and account managers to collaborate on forecasts and review the adjusted values.
products:
  - Manufacturing
release: "264"
---
# Calculate Forecasts for Accounts in a Hierarchy

Generate forecasts for all accounts in a hierarchy and see the rolled up forecast values at a parent account level. Use Data Processing Engine templates, custom fields, and a sample forecast set to calculate and roll over forecast for all child accounts and display the cumulative data at the parent account level. Empower your country managers, regional managers, and account managers to collaborate on forecasts and review the adjusted values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Workflow of the Account Hierarchy Forecast Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_capabilities.htm&release=264.0.0&type=5)**  
    Review the high-level workflow of the Calculate Forecasts for Accounts in a Hierarchy prebuilt app.
- **[Prerequisites for Using the Account Hierarchy Forecast Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_prereqs.htm&release=264.0.0&type=5)**  
    Review these prerequisites before you deploy and use the Calculate Forecasts for Accounts in a Hierarchy prebuilt app.
- **[Install the Account Hierarchy Custom Fields and Permissions Prebuilt App Package](https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_package_custom_fields.htm&release=264.0.0&type=5)**  
    To get access to custom fields, permission sets, dimension sources, and apex classes and triggers for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install an unmanaged package in Salesforce. The custom fields are added to the Advanced Account Forecast Fact object when you install the package. The permission set can be assigned to admins and account managers who manage forecasts.
- **[Install the Account Hierarchy DPEs and Forecast Set Prebuilt App Package](https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_package_dpe.htm&release=264.0.0&type=5)**  
    To get access to Data Processing Engine templates, a sample forecast set, and a sample period group for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install an unmanaged package in Salesforce. You can clone the Data Processing Engine templates and activate the new definitions after you install the package. The period group and the forecast set can be edited as per your business requirements.
- **[Configure the Sample Forecast Set for Account Hierarchy](https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_package_forecast_set.htm&release=264.0.0&type=5)**  
    After you install the Account Hierarchy DPEs and Forecast Set package in your Salesforce org, edit the sample forecast set that’s included as a component in the package. You must clone the Data Processing Engine (DPE) templates that are also part of the package to create and activate DPE definitions. You can then select these definitions in the sample forecast set, and make other changes as required. For example, you can add custom measures, add forecast dimensions, define additional forecast adjustment periods, and more.