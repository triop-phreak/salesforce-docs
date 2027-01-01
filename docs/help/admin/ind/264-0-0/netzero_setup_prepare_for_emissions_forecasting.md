---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2012b32f8faebf88d540e57ded60e0a9cd98da8164a8fe126e85032dae17170
title: Prepare to Set Up Emissions Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_prepare_for_emissions_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_prepare_for_emissions_forecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bdd052c6bc3328a10b23f4cbeccb6c71589707558de923c72b9c989a748093f
description: Accurately forecast your emissions with Advanced Account Forecasting to track your science-based targets.
products:
  - Net Zero
release: "264"
---
# Prepare to Set Up Emissions Forecasting

Accurately forecast your emissions with Advanced Account Forecasting to track your science-based targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. To generate holistic, configurable forecasts, enable Advanced Account Forecasting.
    
    See [Configure Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_customize_task.htm&type=5&language=en_US).
2. Make sure that you have these permission set licenses assigned to the user:
    - Data Pipelines Base User
    - Data Processing Engine Psl
    - Manufacturing Advanced Account Forecast Psl
3. Make sure that these permission sets are assigned to the user:
    - To enable users to track emissions forecasts for measures across multiple dimensions, assign the Manufacturing Advanced Account Forecasting permission set.
        
        See [Assign Permission Sets to Users](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_permsetsa_task.htm&type=5&language=en_US).
    - To allow admin users to customize and use the Data Processing Engine definitions, assign the Data Pipelines Base User permission set.
        
        See [Assign the Permission Set License and Permission Set to Users](https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_assign_permsets.htm&type=5&language=en_US).
    - To allow users to access the features of Data Processing Engine to transform data in your Salesforce org, assign the Use Data Processing Engine permission set.
4. To use data processing engine definitions, enable data pipelines.
    
    See [Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_data_pipelines.htm&release=264.0.0&type=5 "To use data processing engine definitions to query and compute data available in Salesforce, assign permission sets to users and enable data pipelines.").
5. To generate the emissions forecast set, turn on Manage Carbon Emissions Forecast.
    
    See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5 "Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.").
6. To specify null as the default value for numeric columns in your recipes, dataflows, and CSV uploads, select **Allow null measure handling in datasets** in the CRM Analytics settings.
    
    See [Enable Null Measure Handling](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_enable_null_measures.htm&type=5&language=en_US).
7. To generate the forecast for an account by considering dimensions, frequencies, and measures, make sure that the generated sample emissions forecast set is active.
    
    See [Learn About Advanced Account Forecasting in Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_learn_about_advanced_account_forecasting.htm&release=264.0.0&type=5 "Use the Advanced Account Forecasting component of Manufacturing Cloud to generate emissions forecasts in Net Zero Cloud. The basic configuration for emissions forecasting is available in the Sample Emissions Forecast Set.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)
    
    Note If you create a copy of the sample forecast set, make sure that the new forecast set points to the Emissions Forecast Fact object. Otherwise, the TCRM dashboards for forecasting might not work.
8. Define your data processing engine jobs based on the data processing engine definitions templates. Make sure that you make copies of the data processing engine job templates and activate them before running the jobs.
    
    See [Copy and Activate Net Zero Cloud Data Processing Engine Templates](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_copy_activate_data_processing_engine_templates.htm&release=264.0.0&type=5 "Make copies of the available Net Zero Data Processing Engine job templates and activate them before running the jobs. You can't run the out-of-the-box data processing engine job templates because they aren’t active.").
    
    - Initialize Emissions Forecasts: Initializes the values in the emissions forecast fact records. Run this job only one time to initialize emissions forecasts by creating blank emissions forecast fact records and an advanced account forecast set partner record for emissions activities.
    - Calculate Emissions Forecasts: Calculates emissions forecasts by retrieving the actual emissions from annual emissions inventory and the target emissions from annual emissions reduction target for emissions activities. Before running this job, make sure that the emissions inventory is updated and that the business metrics are available for the previous and future years. For more information about emissions inventory, see [Set Emissions Inventory](https://help.salesforce.com/articleView?id=netzero_manager_set_emissions_inventory.htm&language=en_US).
    - Reinitialize Emissions Forecasts: Reinitializes emissions forecast fact records when you update the values for the emissions forecast set record, such as the period, or to forecast emissions based on the latest year’s actual emissions. Run this job when there’s a change in the underlying forecast set or when time moves on and you want to generate data for next year. This job sets the status of the previous advance account forecast fact partner record to Inactive and creates an advance account forecast fact partner record and the corresponding advance account forecast fact record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)
    
    Note Run the Calculate Emissions Forecasts job after every time you run the Initialize Emissions Forecast or Reinitialize Emissions Forecast jobs.

For more information about how to use Advanced Account Forecasting, see [Holistic Forecasts with Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=aaf_admin_parent_concept.htm&language=en_US).