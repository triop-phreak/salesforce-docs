---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a328feb773382f788b320afe32132c51d36270c0ea01f7b3cffd7e984f8261a
title: Set Up Financial Summary Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 925244957f9330f0f700dcc1579e56ea53724d65e937fb2c3818d8e25fa32fca
description: Begin by assigning users the necessary permission sets and object permissions. Enable Financial Summary Rollup. Next, clone and customize Data Processing Engine definitions based on business requirements. You can create a schedule-triggered flow to run the definitions periodically. Don't forget to customize Lightning pages to show the financial summary rollup results.
products:
  - Financial Services
release: "264"
---
# Set Up Financial Summary Rollup

Begin by assigning users the necessary permission sets and object permissions. Enable Financial Summary Rollup. Next, clone and customize Data Processing Engine definitions based on business requirements. You can create a schedule-triggered flow to run the definitions periodically. Don't forget to customize Lightning pages to show the financial summary rollup results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

- **[Editions and Permissions for Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_editions_permissions.htm&release=264.0.0&type=5)**  
    Review the supported editions and permissions for Financial Summary Rollup.
- **[Assign Object Permissions for Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_object_permissions.htm&release=264.0.0&type=5)**  
    Enable permissions on the Account Financial Summary object to access financial summary results and periodically refresh them for updates.
- **[Enable Financial Services Cloud Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_enable_std_objects.htm&release=264.0.0&type=5)**  
    To aggregate financial information from Financial Account and related standard objects, enable the Financial Account Management Standard Objects setting.
- **[Enable Data Pipelines for Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_enable_datapipeline.htm&release=264.0.0&type=5)**  
    To clone, customize, and run predefined Data Processing Engine definitions of the Financial Summary Rollup process type, turn on Data Pipelines in Setup.
- **[Enable Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_enable.htm&release=264.0.0&type=5)**  
    To clone, customize, and run predefined Data Processing Engine definitions of the Financial Summary Rollup process type, and to update and view the summary rollup results, enable the Financial Summary Rollup feature in Setup.
- **[Deploy Data Processing Engine Definitions for Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_configure_dpe_definitions.htm&release=264.0.0&type=5)**  
    Clone and customize Data Processing Engine definitions of the type Financial Summary Rollup based on your business requirements, and activate these definitions.
- **[Periodically Run Data Processing Engine Definitions to Aggregate Financial Information](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_use_flows.htm&release=264.0.0&type=5)**  
    To make sure that all recent record updates to Financial Services Cloud standard objects are accounted for, create schedule-triggered flows so that Data Processing Engine definitions are periodically run and you can view the latest updated summary rollup results.
- **[Customize Lightning Pages to View Summary Rollup Results](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_customize_record_pages.htm&release=264.0.0&type=5)**  
    To show summary rollup results in a clear and organized format, add the Related Records Detail Display component to a Lightning record page.
- **[Considerations for Using Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_considerations.htm&release=264.0.0&type=5)**  
    While setting up Financial Summary Rollup, keep in mind these considerations for cloning, customizing, and running predefined Data Processing Engine definitions.
- **[Data Processing Engine Definition Mapping for Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_dpe_mapping.htm&release=264.0.0&type=5)**  
    Use the Data Processing Engine definition mapping between the managed package and standard definitions to effectively use the Financial Summary Rollup feature.