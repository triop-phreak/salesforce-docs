---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8053a685ee9949ea3c6f2270c47fb80c46428fb54c96b794de4467ab7ddb505
title: Collect Energy Use Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_collect_energy_use_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_collect_energy_use_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92aff84280d35dc95460b7ff3661fa13b4ae60a2d76daaf750904fd1016c40e1
description: Building and asset managers can collect and enter their monthly energy use data into Net Zero Cloud by using the Collect Energy Use Data flow component.
products:
  - Net Zero
release: "264"
---
# Collect Energy Use Data

Building and asset managers can collect and enter their monthly energy use data into Net Zero Cloud by using the Collect Energy Use Data flow component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Developer, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3964e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3964e64 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3964e64 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3964e64 ">To create energy use records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3964e64 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p> OR</p>
              <p><span>Net Zero Cloud</span> Admin</p>
              <p> OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Light</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Upload individual energy use records by using the Collect Energy Use Data flow component. Upload bulk energy use records by using [CSV Data Management for Industries](https://help.salesforce.com/s/articleView?id=ind.csv_file_import.htm&language=en_US).

Before you collect and enter energy use data, make sure that you set up the Collect Energy Use Data flow template. See [Set Up Energy Use Data Collection](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_energy_use_data_collection.htm&language=en_US).

1. From the Collect Energy Use Data flow component, select an energy use type.
2. Enter the energy use information in the form fields and click **Next**.
3. To upload supporting documents, such as a copy of an electricity bill, click **Upload Files**.
4. Click **Finish**.