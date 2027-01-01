---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c1a73468fe5574419ab3e6ae3800358660a6e5eeb6d2335369c535ee6e98a30
title: Create an App to Generate Datasets That Contains External Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_predicted_supply_chain_carbon_emissions_create_app_external_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_create_app_external_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2aba459f56ce49a44276e35157e183f8644435a3f317d486581883315b83d55
description: If you use a connector to sync external data that contains your company’s growth factors and USEEIO categories and the corresponding growth factors, create an app by using the External Data to Predict Supply Chain Emissions template to generate CRM Analytics datasets that contain external data.
products:
  - Net Zero
release: "264"
---
# Create an App to Generate Datasets That Contains External Data

If you use a connector to sync external data that contains your company’s growth factors and USEEIO categories and the corresponding growth factors, create an app by using the External Data to Predict Supply Chain Emissions template to generate CRM Analytics datasets that contain external data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the CRM Analytics for Net Zero add-on license</td></tr></tbody></table>

1. In Analytics Studio, click **Create**, and then select **App**.
2. Select the **External Data to Predict Supply Chain Emissions** template.
3. Review the preview page, and then click **Continue**.
4. Choose whether you want to create an app or to copy the settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce. If the data is not compatible, an error message is shown. Follow the instructions in the message to resolve the issues, and then try to create the app again.
5. Select the external connection that was configured to sync your company’s growth factor data with CRM Analytics.
6. Select an object where you want to store the connected growth factor data.
7. Click **Looks good, next**.
8. Select the fields from the object where you want to store the connected growth factor data.
9. Click **Looks good, next**.
10. Select the external connection that was configured to sync USEEIO categories and the corresponding growth factors with CRM Analytics.
11. Select an object where you want to store the connected USEEIO categories and the corresponding growth factors.
12. Click **Looks good, next**.
13. Select the fields from the object where you want to store the connected USEEIO categories and the corresponding growth factors.
14. Click **Looks good, next**.
15. Name your app, and then click **Create**.
    
    Creating the app takes a few minutes.
16. When the process is completed, refresh the page.
    
    The app generates CRM Analytics datasets containing the connected growth factor data and the USEEIO categories and the corresponding growth factors.
17. To view the generated datasets, go to the DATASETS tab.