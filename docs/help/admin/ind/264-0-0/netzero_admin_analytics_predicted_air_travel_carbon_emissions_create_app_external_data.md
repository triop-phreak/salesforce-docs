---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f16f46c772a8f6aaa691e5f1ee4aadbe96a31b4c1b97fc94ddfdb5d8d47455d0
title: Import External Data Into Salesforce to Predict Carbon Emissions From Air Travel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_predicted_air_travel_carbon_emissions_create_app_external_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emissions_create_app_external_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e789c91eeb2816905bf87bca30cef3a5d3a39eb5d0327acaaa532f111cead882
description: With the External Data to Predict Air Travel Emissions template, you can create an app to input a preconfigured external data source. You can then map and sync the external data to your org.
products:
  - Net Zero
release: "264"
---
# Import External Data Into Salesforce to Predict Carbon Emissions From Air Travel

With the External Data to Predict Air Travel Emissions template, you can create an app to input a preconfigured external data source. You can then map and sync the external data to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Analytics Studio, click **Create**, and then select **App**.
2. Select the **External Data to Predict Air Travel** template, and then click **Continue**.
3. Review the preview page, and then click **Continue**.
4. Choose to create an app or to use settings from an existing app, and then click **Continue**.
5. In the next setup flow window, make these selections:
    1. External Connection: Select an external connection that’s configured to sync data that can be used to predict carbon emissions from air travel.
    2. Connected Object: Select a connected object to which you want to map your external data.
6. Click **Looks good, next**.
7. Map the fields from your external connection to the connected object’s fields.
8. Click **Looks good, next**.
9. Name your app, and then click **Create**.
    
    The process takes a few minutes. When the process is completed, refresh the page.

The app uses external data to create a feature dataset. Use the feature dataset in the Prediction of Air Travel Emissions template to create the actual air travel emission data and the predicted air travel emission data.