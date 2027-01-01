---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eabf91e3c139b0505a045014694feb9a0579d0d570e3a18f3db856a8fd5ce9f
title: Workflow for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e1779c3aaa11d1fe2397fce32098ae95bf6fb580da24940c23b0c5d36e0b88e
description: Salesforce admins configure feature and security settings for Advanced Account Forecasting, define dimension sources and period groups, create forecast sets, and configure forecast calculation mechanisms. They can set up Experience Cloud sites to help partners track forecasts. Users can track, filter, and edit forecasts.
products:
  - Manufacturing
release: "264"
---
# Workflow for Advanced Account Forecasting

Salesforce admins configure feature and security settings for Advanced Account Forecasting, define dimension sources and period groups, create forecast sets, and configure forecast calculation mechanisms. They can set up Experience Cloud sites to help partners track forecasts. Users can track, filter, and edit forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Advanced account forecasting workflow diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/admin_aaf_workflow_diagram.png)

## Prepare Your Org for Advanced Account Forecasting

Turn on these features in Setup.

- Advanced Account Forecasting
- Data Pipelines

See [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&language=en_US).

## Configure Permissions and Security Settings

Assign the [required permissions](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_permsetsa_task.htm&release=264.0.0&type=5 "Assign permission sets to internal users and partners based on their required level of access to Advanced Account Forecasting and related features. Control access to the Mass Update and Import CSV buttons for Advanced Account Forecasting for your users by using permission sets. Before you assign permission sets, ensure that Advanced Account Forecasting and Data Pipelines are enabled.") to users that need to set up and use Advanced Account Forecasting.

To define the forecast dimensions and measures that various users can view, [configure the field-level security](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_flsperm_task.htm&release=264.0.0&type=5 "To differentiate the forecast data that various users can view, configure the field-level security for the Advanced Account Forecast Set Use object and the forecast fact object.") for the Advanced Account Forecast Set Use object and your forecast fact object.

[Create sharing rules](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_create_sharing_rules_task.htm&release=264.0.0&type=5 "Define sharing rules to give users, such as regional managers and account managers, access to Advanced Account Forecast Set Use and forecast fact records. Sharing rules extend your organization-wide default settings. You can create rules based on the record owner or other criteria.") to give various users access to view and edit forecast data.

## Manage Your Forecast Fact Object

The predefined Advanced Account Forecast Fact object includes fields that represent commonly-used forecast dimensions, such as product and period, and measures, such as sales agreement revenue, forecasted quantity, and opportunity revenue. To meet your unique forecasting needs, you can extend the Advanced Account Forecast Fact object or create a custom forecast fact object. See [Manage Your Forecast Fact Object for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_custom_fact_task.htm&release=264.0.0&type=5 "A forecast fact object stores generated forecast values, such as forecast revenue and quantity. Each forecast fact record represents a set of forecast values for a combination of dimensions and a forecast set. The fields in a forecast fact object represent dimensions, such as account and product, and measures, such as opportunity quantity and forecasted revenue. The records in a forecast fact object are updated based on forecast set configurations whenever the forecast data calculations happen. Advanced Account Forecasting includes a predefined forecast fact object called Advanced Account Forecast Fact. To meet your business needs, you can add fields to the Advanced Account Forecast Fact object or create a custom forecast fact object.").

## Configure Data Processing Engine Definitions

For forecast measures that are calculated by using the Batch Process calculation method, Advanced Account Forecasting uses Data Processing Engine (DPE) to generate measure values. Advanced Account Forecasting includes DPE templates that generate, regenerate, rollover, and recalculate forecasts. Clone and use the DPE templates as is, or extend the DPE templates based on your business needs. See [Data Processing Engine for Advanced Account Forecast Calculations](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_dpe_templates.htm&release=264.0.0&type=5 "Advanced Account Forecasting uses Data Processing Engine to filter and aggregate data from orders, opportunities, sales agreements, location, product category, and custom objects. You can activate the out-of-the-box data processing engine jobs, or create and run your own by using existing templates.").

## Define Dimension Sources

Before you select dimensions for your forecast sets, [define the source objects for forecast dimensions](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_dimension_task.htm&release=264.0.0&type=5 "Dimensions are qualitative attributes, such as product, region, customer segment, business unit, and inventory location, that group forecast data. In Advanced Account Forecasting, dimensions segment the forecasts that appear in the forecasts table. When you configure a forecast set, you can select the dimensions to be used in forecast set. To choose dimensions for a forecast set, first, you must define the source objects for the dimensions. For example, you can define Category as the source object for the product category dimension.") in the Advanced Account Forecasting settings in Setup.

## Create Period Groups

To define the duration and the number of periods for which forecasts are generated and displayed, [create period groups](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_period_group_task.htm&release=264.0.0&type=5 "Period groups define the duration and the number of periods for which forecasts are generated and displayed. The duration of a period can be a week, a month, a quarter, or a year. You can specify the number of periods before or after the current period for which forecasts are generated. When you configure a forecast set, you select a period group to define the duration of the forecasts associated with that forecast set. You can use a period group in multiple forecast sets.") in the Advanced Account Forecasting settings in Setup. After you define period groups, you can select period groups to be used for forecast sets.

If your fiscal year follows a different structure from the Gregorian calendar or if you want to use the Weekly forecast frequency, [define custom fiscal years.](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_define_custom_year.htm&release=264.0.0&type=5 "If your fiscal year follows a different structure from the Gregorian calendar, you can define a custom fiscal year. You can calculate, roll over, and show forecasts based on custom fiscal years. You must define a custom fiscal year if you want to use the weekly forecast frequency.")

## Create Forecast Sets

To define the configurations of forecasts for different business objectives, [create forecast sets](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_forecast_set_task.htm&release=264.0.0&type=5 "A forecast set represents a set of configurations for forecasts for a particular business objective. These configurations include forecast dimensions, measures, adjustment periods, calculation methods, and calculation frequencies. Forecast sets can vary based on business units, locations, product lines, or other factors. For example, a company can have two forecast sets: one on the sales demand forecasts for the Hammer product in Japan ship-to location and another for service revenue forecasts for the Forklift product family in the France location."). A forecast set includes configurations for forecast dimensions, measures, adjustment periods, calculation methods, and calculation frequencies. After you create a forecast set, activate it.

## Create Custom Dimensions and Measures

To create a custom dimension, create a custom lookup field on the Advanced Account Forecast Fact object or your custom forecast fact that represents the dimension. Add the new field as a dimension source. Then, add the new field as a dimension in a forecast set.

To create a custom measure, create a custom number, currency, or formula field on the Advanced Account Forecast Fact object or your custom forecast fact that represents the measure. Then, add the new field as a measure in a forecast set.

## Orchestrate Forecast Calculations

For forecast measures that are calculated by using the Batch Process calculation method, create flows to orchestrate the end-to-end process of calculating forecasts. You can use flows that come with prebuilt apps, customize the templates based on your unique needs, or create flows from scratch. See [Flow for Advanced Account Forecast Calculations](https://help.salesforce.com/s/articleView?id=ind.admin_aaf_flow_calculate_acccount_forecasts.htm&release=264.0.0&type=5 "Use flows to orchestrate the end-to-end process of calculating forecasts. You can create flows that run data processing engine definitions to calculate forecasts based on sales agreements, orders, opportunities, or other records. To get started quickly, use the default flows that come with prebuilt apps or customize the templates based on your needs. You can also build a flow from scratch and add the invocable actions for Advanced Account Forecasting and Data Processing Engine to your flows.").

You can also [use triggers to run forecast calculations](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_use_triggers_task.htm&release=264.0.0&type=5 "If you’re using custom advanced account forecast fact objects for your forecasts, you can create triggers to calculate forecasts for your accounts instead of using the CalculateAdvancedForecast invocable action in the flow. A trigger is Apex code that executes before or after specific data manipulation language (DML) events occur, such as before object records are inserted into the database, or after records have been deleted.").

## Set Up Forecasting in Experience Cloud Sites

To help partner users track forecasts in your partner portal, [set up an Experience Cloud site for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.sa_admin_communityoverview_concept.htm&language=en_US).

Add a menu item for the Advanced Account Forecast Set Use or Advanced Account Forecast Set Partner objects. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Advanced Account Forecasting is available only for Partner Community users. This feature does not support Customer Community Plus (CCP) licenses. To ensure users can access advanced forecasting data and functionality, verify that they are assigned the appropriate Partner Community license.

## Track and Adjust Forecasts

Users can track forecasts for business contexts in advanced account forecast set use records. They can filter forecasts by dimensions, time periods, or list views for the Advanced Account Forecast Fact object. They can update individual forecast values or simultaneously update multiple values during the adjustment period defined for their user profile. See [Advanced Account Forecasts Tracking and Adjustment](https://help.salesforce.com/s/articleView?id=ind.aaf_user_container_concept.htm&release=264.0.0&type=5 "Track advanced account forecasts to make informed decisions, draw easy comparisons between data points, and monitor key metrics over time. Adjust individual or multiple forecast values simultaneously, based on industry trends, business planning, and other factors. Filter forecasts to concentrate on the relevant data and easily identify patterns.").

## Set Up Analytics on Forecasts

Deploy Analytics for Advanced Account Forecasting by assigning permissions, enabling CRM Analytics, and creating and sharing the analytics app with your users. See [Deploy Advanced Account Forecasting Analytics for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_admin_analytics_deploy.htm&release=264.0.0&type=5 "Use the Advanced Account Forecasting Analytics for Manufacturing app to gain insights into your forecast data and develop accurate forecasts to optimize your production and operations. Deploy Advanced Account Forecasting Analytics for Manufacturing by assigning permissions, enabling CRM Analytics, and creating and sharing the analytics app for your users.").