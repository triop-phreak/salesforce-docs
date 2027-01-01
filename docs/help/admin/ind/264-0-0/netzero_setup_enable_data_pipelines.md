---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5fb7b12b85c6be577a58971f8c5b87910901f836f188b931b033950717f9e97
title: Enable Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_enable_data_pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_data_pipelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1678a7d5a599fed3a29d45baf40daee85ae0499d1d817384138ded41496e35aa
description: To use data processing engine definitions to query and compute data available in Salesforce, assign permission sets to users and enable data pipelines.
products:
  - Net Zero
release: "264"
---
# Enable Data Pipelines

To use data processing engine definitions to query and compute data available in Salesforce, assign permission sets to users and enable data pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15225e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15225e72 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15225e72 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15225e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15225e72 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15225e72 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15225e72 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. Assign the permission sets.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. To create, customize, run, and monitor the data processing engine definitions, select an admin user.
    3. In the Permission Set Assignments section, click **Edit Assignments**.
    4. Select the Data Pipelines Base User permission set from the Available Permission Sets list, and move it to the Enabled Permission Sets list.
    5. To access data processing engine definitions to transform data, select a standard user.
    6. In the Permission Set Assignments section, click **Edit Assignments**.
    7. Select the Use Data Processing Engine permission set from the Available Permission Sets list, and move it to the Enabled Permission Sets list.
    8. Save your changes.
2. Enable data pipelines.
    1. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**.
    2. Enable Data Pipelines.
    3. Refresh the page.