---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61bafaee8075ee573f21a08d74a638456a90f17a5277adf5c879766101ddc8af
title: Create an App to Predict Carbon Emission and Fuel Consumption of Stationary Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_create_stationary_asset_energy_consumption_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_create_stationary_asset_energy_consumption_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09de7dee29b9de3f81e536d2aaefdf7ce1cbb93f7a50e0862afc33a033ac11a2
description: Use the Stationary Asset Energy Consumption template to create an app that generates predictions about carbon emissions and fuel consumption of your stationary assets for a specific year.
products:
  - Net Zero
release: "264"
---
# Create an App to Predict Carbon Emission and Fuel Consumption of Stationary Assets

Use the Stationary Asset Energy Consumption template to create an app that generates predictions about carbon emissions and fuel consumption of your stationary assets for a specific year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **Stationary Asset Energy Consumption**, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce.
    
    1. If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
6. If you have imported and synced external stationary asset data, select the dataset containing this data, and then click **Looks good, next**.
    
    For more information, see [Import of Your External Stationary Asset Data into CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_stationary_asset_templates_prerequisites.htm&release=264.0.0&type=5 "Enable CRM Analytics, assign permission sets to admins and users, and set field-level security for all the required fields.").
7. Enter the year for which you want to get energy consumption predictions and suggestions to reduce your predicted carbon emissions, and then click **Looks good, next**.
    
    You can change the prediction year later, in the dashboard.
8. Enter a name for your app, and then click **Create**.
    
    The creation of the app takes a few minutes. When the process is complete, refresh the page to view your app.

The app now runs preconfigured recipes to create feature, example, and prediction datasets, and dashboards. The app also installs the Einstein Discovery model that generates the predictions.