---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41955d9d7a1fa716085748d02b79210b11593df2bc54375891c68d01dd609298
title: Copy and Activate Net Zero Cloud Data Processing Engine Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_copy_activate_data_processing_engine_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_copy_activate_data_processing_engine_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dba2f32d74bec496521575b12024bfabd2d10279d3963de3662bb25705ec065
description: Make copies of the available Net Zero Data Processing Engine job templates and activate them before running the jobs. You can't run the out-of-the-box data processing engine job templates because they aren’t active.
products:
  - Net Zero
release: "264"
---
# Copy and Activate Net Zero Cloud Data Processing Engine Templates

Make copies of the available Net Zero Data Processing Engine job templates and activate them before running the jobs. You can't run the out-of-the-box data processing engine job templates because they aren’t active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23261e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23261e75 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23261e75 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23261e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23261e75 "><span>Net Zero Cloud</span> Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23261e75 ">To customize and use the Data Processing Engine templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23261e75 ">Data Pipelines Base User</td>

          </tr>
        </tbody>
      </table>

Assign the Data Pipelines Base User permission set to admins so that admins can customize and use the Data Processing Engine templates. To aggregate emissions using data processing engine definitions, enable data pipelines. See [Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_data_pipelines.htm&release=264.0.0&type=5 "To use data processing engine definitions to query and compute data available in Salesforce, assign permission sets to users and enable data pipelines.").

1. From Setup, in the Quick Find box, enter Data Processing and then select **Data Processing Engine**.
2. Select a job template to copy.
3. Click **Save As**.
4. Enter a name and if needed, a description.
5. Select the **Net Zero** process type.
6. Save your changes.
7. Click **Activate**.