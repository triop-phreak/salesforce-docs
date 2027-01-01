---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 399a9d68d1ce406a936ee0765478728fb330cd5cd1096ce11f72d8d6731a9579
title: Create the Order Forecasting for Manufacturing App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_analytics_order_forecasting_create_app_from_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting_create_app_from_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 544721846ffdef08adc980e0ef08545463e51e5e6af566cccd89dd1a433d8d28
description: Generate statistical order forecasting for advanced account forecast sets using a custom app. With the Order Forecasting for Manufacturing template, you can create a custom app to deploy a preconfigured recipe that generates statistical order forecasts. The preconfigured recipe uses a Time Series Forecasting Transformation node with the Multiplicative model to generate these forecasts.
products:
  - Manufacturing
release: "264"
---
# Create the Order Forecasting for Manufacturing App

Generate statistical order forecasting for advanced account forecast sets using a custom app. With the Order Forecasting for Manufacturing template, you can create a custom app to deploy a preconfigured recipe that generates statistical order forecasts. The preconfigured recipe uses a Time Series Forecasting Transformation node with the Multiplicative model to generate these forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To generate statistical order forecasting, your Salesforce org must have more than 24 months of data at the account and product granularity level.

1. In Analytics Studio, click **Create**, and then select **App**.
2. Select the **Order Forecasting for Manufacturing** template, and then click **Continue**.
3. Review the preview page, and then click **Continue**.
4. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce.
5. If the compatibility check reports any issues, follow the instructions in the error messages to resolve them, and then try to create the app again.
6. If the compatibility check completes successfully, click **Looks good, next**.
7. In the next setup flow window, make these selections:
    1. Advanced Account Forecast Set: Select an advanced account forecast set for which you want to forecast orders.
    2. Advanced Account Forecast Dimensions: Specify the forecast dimensions for the selected advanced account forecast set. You can specify up to two forecast dimensions.
    3. Order Fields: Select order fields that map to the specified forecast dimensions when the specified dimensions don’t include product or product category.
8. Click **Looks good, next**.
9. In the next setup flow window, make these selections:
    1. Forecast Frequency: Select the forecast frequency for the selected advanced account forecast set.
    2. Example Set Period Count: Specify the period for which you want to train the model using the example dataset.
    3. Forecast Period Count: Specify the period for which you want to generate forecasts for the selected advanced account forecast set. Ensure that this value is less than the Example Set Period Count value.
10. Click **Looks good, next**.
11. Name your app, and then click **Create**.
    
    The process takes a few minutes. When the process is completed, refresh the page.

#### See Also

- [Time Series Forecasting Transformation: Forecast Measures](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_timeseriesforecasting.htm&type=5&language=en_US)