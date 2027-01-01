---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3546d979dc9c648f8da12dc51b1c08494c87d68beb3c5cddac346a568912f5d6
title: Create an App to Predict Carbon Emissions from Air Travel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_predicted_air_travel_carbon_emissions_create_app_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emissions_create_app_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 227bc97c19c023172509a54fdf4da337782ccf0f52212ddfbad8d4eb4ca14a1d
description: By using the Prediction of Air Travel Emissions template, you can create an app that consumes the feature dataset, and the preconfigured and synced data from the Net Zero schema.
products:
  - Net Zero
release: "264"
---
# Create an App to Predict Carbon Emissions from Air Travel

By using the Prediction of Air Travel Emissions template, you can create an app that consumes the feature dataset, and the preconfigured and synced data from the Net Zero schema.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Analytics Studio, click **Create**, and then select **App**.
2. Select the **Prediction of Air Travel Emissions** template, and then click **Continue**.
3. Review the preview page, and then click **Continue**.
4. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce.
    
    1. If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
5. Select a field in the external dataset that contains data to consider as a company growth factor and to use to predict emissions.
6. Select a year whose air travel data can be used as a baseline to predict air travel emissions.
7. Select a dataset that contains external data to predict air travel emissions.
8. Click **Looks good, next**.
9. Enter a name for your app, and then click **Create**.
    
    The process takes a few minutes.
10. To view your app after the process is completed, refresh the page.

The app now runs preconfigured recipes to generate the actual yearly and monthly air travel emission data, the predicted yearly and monthly air travel emission data, and a dashboard.