---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da284a53d2057f4bd17a53d2789c46d129820b4c64a0e3204a2c2b4fcb05001d
title: Generate Emissions Forecasts for the First Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_generate_emissions_forecasts_for_the_first_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_emissions_forecasts_for_the_first_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b94033db2032f708cb0287242f485973ba3d51a5740321a33f15af552e355231
description: Forecast sets are required to generate emissions forecasts. A forecast set contains information necessary to generate the forecast for an account and considers custom dimensions, frequencies, and measures. The emissions forecast for an account is generated based on its business measures, such as revenue or employee count, and the actual emissions data from previous years.
products:
  - Net Zero
release: "264"
---
# Generate Emissions Forecasts for the First Time

Forecast sets are required to generate emissions forecasts. A forecast set contains information necessary to generate the forecast for an account and considers custom dimensions, frequencies, and measures. The emissions forecast for an account is generated based on its business measures, such as revenue or employee count, and the actual emissions data from previous years.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. To generate the emissions forecast set, enable the Manage Carbon Emissions Forecast setting. For more information, see [Enable Net Zero Cloud Settings](https://help.salesforce.com/articleView?id=netzero_setup_enable_add_netzero_settings.htm&language=en_US).
    
    Enabling the Manage Carbon Emissions Forecast setting generates:
    
    - A Sample Emissions Forecast Set, which contains seeded information for emissions forecasts. To view the sample emissions forecast set, go to Setup, and in Feature Settings, under Manufacturing, select Advanced Account Forecasting. Use the sample emissions forecast set, which contains all the dimensions required to generate emissions forecasts.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note Emissions forecasts are always generated for a yearly period.
    - Seeded emissions activities, which are mapped to emissions generating activities and the greenhouse gas categories that are used to aggregate emissions for these activities. The values in the seeded emissions activities are generated from the existing carbon footprints or from the annual emissions inventory. For more information, see [Emissions Activities and Their Emissions Scope Categories](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_emissions_activities_and_their_emissions_scope_categories.htm&release=264.0.0&type=5 "Map your company’s emissions generating activities to the greenhouse gas categories that are used to aggregate emissions for these activities.").
2. Create an account that represents the company for which you are forecasting. For more information, see [Create Account](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account.htm&release=264.0.0&type=5 "A default Account record for your organization is required for emissions forecasting. Emissions forecasting is supported only for a single account, which represents the entire company for which you are forecasting.").
3. To initialize emissions forecasts for your account and the default forecast set, run the Initialize Emissions Forecasts job. The Initialize Emissions Forecasts job creates blank emissions forecast fact records for multiple emissions activities and an advanced account forecast set partner record. See [Run Net Zero Cloud Data Processing Engine Definition](https://help.salesforce.com/articleView?id=netzero_setup_run_net_zero_cloud_data_processing_engine_definition.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Emissions forecasts are always generated for a yearly period.
4. To update the values in the advance account forecast fact records, run the Calculate Emissions Forecasts job. The Calculate Emissions Forecasts job retrieves the actual emissions from annual emissions inventory and the target emissions from annual emissions reduction target for the emissions activities, and calculates the emissions forecasts. See [Run Net Zero Cloud Data Processing Engine Definition](https://help.salesforce.com/articleView?id=netzero_setup_run_net_zero_cloud_data_processing_engine_definition.htm&language=en_US).

- **[Emissions Activities and Their Emissions Scope Categories](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_emissions_activities_and_their_emissions_scope_categories.htm&release=264.0.0&type=5)**  
    Map your company’s emissions generating activities to the greenhouse gas categories that are used to aggregate emissions for these activities.
- **[Measure Types](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_measure_types.htm&release=264.0.0&type=5)**  
    To generate emissions forecasts, you must enter some measures, while others are automatically calculated.

#### See Also

- [Run a Data Processing Engine Definition from the Builder](https://help.salesforce.com/s/articleView?id=ind.dpe_definition_run_builder.htm&type=5&language=en_US)