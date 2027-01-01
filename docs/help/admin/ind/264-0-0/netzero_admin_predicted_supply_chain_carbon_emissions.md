---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22faf3f93d8bd69214abc4f98b25124ba8262cd123d3f10839fa29166026aafc
title: Predictions for Carbon Emission from Supply Chain Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_predicted_supply_chain_carbon_emissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69ec0c4d3c57f1bb39346910fcf4dc565da4e8e106bdf612b1c7fa1c5b1540e5
description: Create an app by using the Prediction of Supply Chain Emissions template to get predictions about carbon emissions from your company’s supply chain activities. Embed the Predicted Supply Chain Emissions dashboard on the Home page to view the predictions of the supply chain emissions. Reduce your company's carbon emissions by analyzing the predictions of the supply chain emissions.
products:
  - Net Zero
release: "264"
---
# Predictions for Carbon Emission from Supply Chain Activities

Create an app by using the Prediction of Supply Chain Emissions template to get predictions about carbon emissions from your company’s supply chain activities. Embed the Predicted Supply Chain Emissions dashboard on the Home page to view the predictions of the supply chain emissions. Reduce your company's carbon emissions by analyzing the predictions of the supply chain emissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the CRM Analytics for Net Zero add-on license</td></tr></tbody></table>

External data with your company’s growth factors and USEEIO categories and the corresponding growth factors is required to get the predictions. You can sync this external data to CRM Analytics by uploading CSV files containing the required details or by configuring a remote connection. If you configure a remote connection to sync external data, create an app to generate CRM Analytics datasets with the synced external data, by using the External Data to Predict Supply Chain Emissions template.

- **[Enable CRM Analytics and Assign Permissions](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_setup_crm_analytics.htm&release=264.0.0&type=5)**  
    Enable CRM Analytics and assign the required permissions to admins and users. Set field-level security for the fields that are used by the CRM Analytics apps created by using the External Data to Predict Supply Chain Emissions template and the Prediction of Supply Chain Emissions template.
- **[Prepare Internal and External Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_internal_external_data.htm&release=264.0.0&type=5)**  
    Sync objects locally or connect to remote data outside of Salesforce to prepare the input data.
- **[Create an App to Predict Carbon Emissions from Supply Chain Activities](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_create_app.htm&release=264.0.0&type=5)**  
    Create an app by using the Prediction of Supply Chain Emissions template to get the prediction of supply chain emissions for a future year. The predictions are based on scope 3 procurement items, procurement emissions factor set items, your company’s growth factors, and USEEIO categories and the corresponding company growth factors.
- **[Generated Recipe and Dataset](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_recipe_dataset.htm&release=264.0.0&type=5)**  
    The app created by using the Prediction of Supply Chain Emissions template creates the Predicted Supply Chain Emissions Dataset recipe.
- **[Predicted Supply Chain Emissions Dashboard](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_dashboard.htm&release=264.0.0&type=5)**  
    Show interactive visualizations of predicted carbon emissions from supply chain activities, by adding the Predicted Supply Chain Emissions dashboard to the Home page.