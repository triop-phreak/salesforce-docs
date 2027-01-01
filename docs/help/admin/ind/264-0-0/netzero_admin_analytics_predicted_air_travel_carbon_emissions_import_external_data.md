---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 616bc303a459a6586bf4f0408f142cf258ae7ef55c26fcbd29510818aa7f1e25
title: Import Your External Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_predicted_air_travel_carbon_emissions_import_external_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emissions_import_external_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c79b885828d39c4723bab2eb3cf01646f6dc4fd287083e6168a49292c0e7bee6
description: Create a remote connection or upload a CSV file to sync external data. Use the synced external data to get predicted carbon emissions from air travel by using CRM Analytics.
products:
  - Net Zero
release: "264"
---
# Import Your External Data

Create a remote connection or upload a CSV file to sync external data. Use the synced external data to get predicted carbon emissions from air travel by using CRM Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5729e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5729e69 ">To create a remote connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5729e69 ">Add Analytics Remote Connections, Edit Analytics Dataflows, and Use Analytics</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5729e69 ">To use, edit, or delete a remote connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5729e69 ">Edit CRM Analytics Dataflows and Use Analytics</td>

          </tr>
        </tbody>
      </table>

You can upload external data into Salesforce in these ways:

- Configure a connector to upload external data into Salesforce, and then use the External Data to Predict Air Travel Emissions template to sync the data.
- Upload the external data in the CSV format, after making sure that the field labels in the file match the field labels mentioned in [Prepare Your External Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emissions_prepare_external_data.htm&release=264.0.0&type=5 "The machine learning model requires external data to predict carbon emissions from air travel.").

#### See Also

- [Connect to Data Outside of Salesforce](https://help.salesforce.com/articleView?id=analytics.bi_integrate_connectors_remote.htm&type=5&language=en_US)
- [Upload a CSV File to Create a Dataset](https://help.salesforce.com/articleView?id=analytics.bi_dataset_create.htm&type=5&language=en_US)