---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e260fe3b828dd8ab931db9623856481d11d561dbc937548297f2d67a16983517
title: Emissions Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_emissions_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_emissions_forecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f3f7d53a991ae3ecfb9a9954842742957f8577776154f05908b04f6b2a76858
description: Use emissions forecasting to generate accurate emissions forecasts and track your science-based targets. You can adjust the forecasts based on planned emissions savings initiatives.
products:
  - Net Zero
release: "264"
---
# Emissions Forecasts

Use emissions forecasting to generate accurate emissions forecasts and track your science-based targets. You can adjust the forecasts based on planned emissions savings initiatives.

- **[Prepare to Set Up Emissions Forecasting](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_prepare_for_emissions_forecasting.htm&release=264.0.0&type=5)**  
    Accurately forecast your emissions with Advanced Account Forecasting to track your science-based targets.
- **[Learn About Advanced Account Forecasting in Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_learn_about_advanced_account_forecasting.htm&release=264.0.0&type=5)**  
    Use the Advanced Account Forecasting component of Manufacturing Cloud to generate emissions forecasts in Net Zero Cloud. The basic configuration for emissions forecasting is available in the Sample Emissions Forecast Set.
- **[Set Up Forecast Periods](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_forecast_periods.htm&release=264.0.0&type=5)**  
    Edit the sample emissions forecast set period groups to modify the periods for which forecasts are generated.
- **[Learn About Net Zero Cloud Data Processing Engine Templates](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_learn_about_net_zero_cloud_data_processing_engine_templates.htm&release=264.0.0&type=5)**  
    Net Zero Cloud provides Data Processing Engine templates to process high-volume calculations based on custom or standard objects. After you copy and activate the templates, run the Data Processing Engine jobs and track their execution by using Monitor Workflow Services.
- **[Copy and Activate Net Zero Cloud Data Processing Engine Templates](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_copy_activate_data_processing_engine_templates.htm&release=264.0.0&type=5)**  
    Make copies of the available Net Zero Data Processing Engine job templates and activate them before running the jobs. You can't run the out-of-the-box data processing engine job templates because they aren’t active.
- **[Run Net Zero Cloud Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_run_net_zero_cloud_data_processing_engine_definition.htm&release=264.0.0&type=5)**  
    Run an active Data Processing Engine definition from the definition’s builder. When running a definition from the builder, you can provide input variable values that are used only for that run.
- **[Automate Emissions Forecasts](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_automate_emissions_forecasts.htm&release=264.0.0&type=5)**  
    Orchestrate a flow by using Flow Builder to automate calculation of emissions forecasts. Use flows to run the Calculate Emissions Forecasts data processing engine job to retrieve the actual emissions from annual emissions inventory and the target emissions from annual emissions reduction target for emissions activities, and calculate the emissions forecasts. Schedule the flow according to your requirements.