---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c14306d3d2eece8c9413e52c52dd81c566836d0512034e8c2627648cac7dd410
title: Sync External Data with CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_predicted_supply_chain_carbon_emissions_sync_external_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_sync_external_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 049cccf62e0e0179921c09cbc31ebc110fdf9bbbfbf029a081998a6295c0ee7a
description: Create a remote connection or upload a CSV file to sync external data with CRM Analytics.
products:
  - Net Zero
release: "264"
---
# Sync External Data with CRM Analytics

Create a remote connection or upload a CSV file to sync external data with CRM Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the CRM Analytics for Net Zero add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17987e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17987e78 ">To create a remote connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17987e78 ">Add Analytics Remote Connections, Edit CRM Analytics Dataflows, and Use
              Analytics</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17987e78 ">To use, edit, or delete a remote connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17987e78 ">Edit CRM Analytics Dataflows and Use Analytics</td>

          </tr>
        </tbody>
      </table>

You can sync external data in any of these ways.

- [Configure a connector to sync external data](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_remote.htm&type=5&language=en_US).
- Upload the external data in CSV format, after making sure that the CSV file contains the columns mentioned in [Prepare Your External Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_external_data.htm&type=5&language=en_US).

Then use the External Data to Predict Supply Chain Emissions template to create an app that generates CRM Analytics datasets containing the external data.

#### See Also

- [Connect to Data Outside of Salesforce](https://help.salesforce.com/articleView?id=analytics.bi_integrate_connectors_remote.htm&type=5&language=en_US)
- [Upload a CSV File to Create a Dataset](https://help.salesforce.com/articleView?id=analytics.bi_dataset_create.htm&type=5&language=en_US)