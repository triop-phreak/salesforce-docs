---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 776504225b57119b12b276110938b6d92257fdcdac86626e72f6a18999798461
title: Run Net Zero Cloud Data Processing Engine Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_run_net_zero_cloud_data_processing_engine_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_run_net_zero_cloud_data_processing_engine_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 098bafd3fd19f09f6b709da7df47d2a073f505a4724ad46427c5fa0bb9f4c92d
description: Run an active Data Processing Engine definition from the definition’s builder. When running a definition from the builder, you can provide input variable values that are used only for that run.
products:
  - Net Zero
release: "264"
---
# Run Net Zero Cloud Data Processing Engine Definition

Run an active Data Processing Engine definition from the definition’s builder. When running a definition from the builder, you can provide input variable values that are used only for that run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7614e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7614e75 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7614e75 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7614e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7614e75 "><span>Net Zero Cloud</span> Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7614e75 ">To run a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7614e75 ">
              <p>Data Pipelines Base User</p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Data Processing and then select **Data Processing Engine**.
2. Open an active job.
3. Click **Run Definition**.
4. Click **Next**.
5. To identify the account for which the forecast is being run, enter the account name. For more information about creating the account, see [Create Account](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account.htm&type=5&language=en_US).
6. To identify the emission forecast set, enter the forecast set name.
7. Click **Run Definition**.

You can track the job’s progress in Monitor Workflow Services. For more information about monitoring your running data processing engine jobs, see [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&type=5&language=en_US).