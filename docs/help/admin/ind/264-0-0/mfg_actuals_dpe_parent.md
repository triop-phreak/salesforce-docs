---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adfbb05e831a38e58dfa108cf3cbe186eef2aa5436af222c73d11f2654bf979e
title: Calculate Actuals for Sales Agreements Using the Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_actuals_dpe_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f067277c392a581368ce48f23635255888e182d6c0dbf737c3266450b73bcd18
description: The Calculate Actuals Using Data Processing Engine prebuilt app helps you automatically calculate actual quantity and actual revenue of sales agreements using a Data Processing Engine definition. You can calculate actual quantities and revenues for past, current, and future schedules of one or more sales agreements. You can also specify the status of orders that are considered for the calculation. You can also schedule the calculation via a predefined scheduled flow, and customize the actuals calculation logic by customizing the predefined Data Processing Engine template.
products:
  - Manufacturing
release: "264"
---
# Calculate Actuals for Sales Agreements Using the Data Processing Engine

The Calculate Actuals Using Data Processing Engine prebuilt app helps you automatically calculate actual quantity and actual revenue of sales agreements using a Data Processing Engine definition. You can calculate actual quantities and revenues for past, current, and future schedules of one or more sales agreements. You can also specify the status of orders that are considered for the calculation. You can also schedule the calculation via a predefined scheduled flow, and customize the actuals calculation logic by customizing the predefined Data Processing Engine template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

You can easily access all components of this sample app in the Manufacturing Cloud Learning Trial Org. Or, you can depoy the prebuilt app in your own org to seamlessly integrate with your existing business processes.

- **[Workflow of the Actuals Calculation Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_capabilities.htm&release=264.0.0&type=5)**  
    Review the high-level workflow of the Actuals Calculation Using Data Processing Engine prebuilt app.
- **[Prerequisites for Using the Actuals Calculation Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_prereq.htm&release=264.0.0&type=5)**  
    Review these prerequisites before you deploy and use the Calculate Actuals Using Data Processing Engine prebuilt app.
- **[Install the Actuals Calculation Field and Permission Set Prebuilt App Package](https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_first_package.htm&release=264.0.0&type=5)**  
    To get access to a custom field and a permission set for the Calculate Actuals Using Data Processing Engine prebuilt app, first install an unmanaged package in Salesforce. The custom field Calculate actual values using DPE can be added to the Sales Agreement record page layout. The permission set Data Processing Engine Based Actuals Calculation for Sales Agreements can be assigned to admins, account managers, and sales managers who manage sales agreements.
- **[Assign Permission Sets to Users for Using the Actuals Calculation Prebuilt App](https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_permission_sets.htm&release=264.0.0&type=5)**  
    After you deploy the Actuals Calculation Field and Permission Set package in your org, assign the Data Processing Engine Based Actuals Calculation for Sales Agreements permission set to your users as required. Make sure you assign the permission to the admin users and integration users at a minimum.
- **[Install the Actuals Calculation Flow and DPE Prebuilt App Package](https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_second_package.htm&release=264.0.0&type=5)**  
    To get access to a Data Processing Engine template and a scheduled flow template for the Calculate Actuals Using Data Processing Engine prebuilt app, install an unmanaged package in Salesforce. The Data Processing Engine template Calculate Actual Products Quantity Revenue can be cloned and activated for use. The Calculate Actual Products Quantity Revenue Scheduled Flow can be saved and activated for use.

#### See Also

- [Manage Sales Agreements Actuals](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_parent.htm&release=264.0.0&type=5 "With sales agreements, sales teams can track the actual revenue and quantity values, or actuals, from fulfilled orders. Sales teams can compare actuals with planned revenue and quantity values to track customer compliance with sales agreements.")