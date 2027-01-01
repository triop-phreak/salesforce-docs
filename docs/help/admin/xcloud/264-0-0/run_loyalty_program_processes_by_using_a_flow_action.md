---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a711d00928fa43fa4b38d370fd9f2f6cb7855a18dc06bf249ed0f811e988ff5e
title: Run Loyalty Program Processes by Using a Flow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/run_loyalty_program_processes_by_using_a_flow_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.run_loyalty_program_processes_by_using_a_flow_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aa9eda77da43814295b895ca9bf3313a19c2f2fe8c1794240506dae98474bd8
description: Loyalty program processes can be created for various transactional, nontransactional, and tier-processing tasks in loyalty management. Processes are run based on defined parameters and rules. After you activate a process and the process's rules, you can find the processes in the Flow Builder actions in the Loyalty category.
products:
  - Loyalty Management
release: "264"
---
# Run Loyalty Program Processes by Using a Flow Action

Loyalty program processes can be created for various transactional, nontransactional, and tier-processing tasks in loyalty management. Processes are run based on defined parameters and rules. After you activate a process and the process's rules, you can find the processes in the Flow Builder actions in the Loyalty category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21406e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21406e72 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21406e72 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21406e72 ">To access Loyalty Management actions in Flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21406e72 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select a flow type, and then click **Next**.
4. Select a layout, and then click **Next**.
5. Click +.
6. Select **Action**.
7. In the Category section, select **Loyalty**.
8. Search for and select the loyalty program process name in the Actions list.
9. Enter a name and API name for the action.
10. Specify the input values. Input values vary for loyalty program process types.
11. Click **Done**.
12. Save your changes, and then activate the flow.
    
    If you process a high volume of records in batches, use Batch Management jobs to ensure that records are processed in manageable chunks.