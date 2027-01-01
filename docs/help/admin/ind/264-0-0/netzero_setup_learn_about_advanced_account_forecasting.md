---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4e7e3c11b025e714dd46a054d213af8b822ee50f0f509db89ac0aa40213837c
title: Learn About Advanced Account Forecasting in Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_learn_about_advanced_account_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_learn_about_advanced_account_forecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3877dc0b5705bd417705d3ba562a7ff908fac36b3bc57e1e88a7e41822348cc2
description: Use the Advanced Account Forecasting component of Manufacturing Cloud to generate emissions forecasts in Net Zero Cloud. The basic configuration for emissions forecasting is available in the Sample Emissions Forecast Set.
products:
  - Net Zero
release: "264"
---
# Learn About Advanced Account Forecasting in Net Zero Cloud

Use the Advanced Account Forecasting component of Manufacturing Cloud to generate emissions forecasts in Net Zero Cloud. The basic configuration for emissions forecasting is available in the Sample Emissions Forecast Set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

An emissions forecast set contains information necessary to generate the emissions forecast for an account and considers dimensions, frequencies, and measures. The emissions forecast for an account is generated based on its business measures, such as revenue or employee count, and the actual emissions data from previous years.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note As emissions forecasting is supported for a single account, make sure that it represents the entire company for which you’re forecasting.

To generate the emissions forecast set, enable the Manage Carbon Emissions Forecast setting. For more information, see [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5 "Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.").

Enabling the Manage Carbon Emissions Forecast setting generates:

- A sample emissions forecast set, which contains seeded information for emissions forecasts. To view the sample emissions forecast set, go to Setup, in Feature Settings, under Manufacturing, select **Advance Account Forecasting**.
    
    The sample emissions forecast set includes:
    
    - Forecast set details, which include information such as dimensions, measures, and measure groups.
    - Dimensions, which include a hierarchical arrangement of emissions activities:
        
        - The lowest level of emissions activities has assets and activities that generate emissions, such as Scope 3 Business Travel.
        - The mid level is the scope category to which a lowest level emissions activity belongs, such as Scope 3.
        - The top level, All Emissions, which represents the total emissions for the account.
        
        For a complete list of emissions activities, see [Emissions Activities and Their Emissions Scope Categories](https://help.salesforce.com/articleView?id=netzero_manager_emissions_activities_and_their_emissions_scope_categories.htm&language=en_US).
    - Period Group, which includes prepopulated periods for which forecasts are generated. You can’t modify the forecast frequency period, which is set as Year. By default, forecasts are generated for 15 years in the future, and from 7 years in the past.
        
        If necessary, you can modify the seeded value in the sample emissions forecast set. See [Set Up Forecast Periods](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_forecast_periods.htm&release=264.0.0&type=5 "Edit the sample emissions forecast set period groups to modify the periods for which forecasts are generated.").
- Seeded emissions activities, which are mapped to emission generating activities and the greenhouse gas categories that are used to aggregate emissions for these activities.