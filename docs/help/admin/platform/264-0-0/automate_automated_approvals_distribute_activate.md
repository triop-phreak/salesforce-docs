---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fce600bd63073121a08a63577ec45abf469a1dcc41291d8d8729be35660a9e3
title: Activate or Deactivate a Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_distribute_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_distribute_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f89642fd65c846cead34f6be5f7d8cc01ee15c242a26e034bc838e3a8f07b13
description: You can have multiple versions of a flow approval process in Salesforce, but only one version of each flow approval process can be active at a time. You can activate or deactivate a flow approval process in Flow Builder or from the flow approval process’s detail page in Setup.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Activate or Deactivate a Flow Approval Process

You can have multiple versions of a flow approval process in Salesforce, but only one version of each flow approval process can be active at a time. You can activate or deactivate a flow approval process in Flow Builder or from the flow approval process’s detail page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127781e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127781e61 ">To activate or deactivate a flow approval process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127781e61 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127781e61 "> To activate a record-triggered flow approval process: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127781e61 ">View All Data</td>

          </tr>
        </tbody>
      </table>

When you activate a flow approval process version, the previously activated version, if one exists, is deactivated. Any in-progress approval submission based on the flow approval process continues to run using the version that it started with.

1. To activate or deactivate a flow approval process in the details view, from Setup, in the Quick Find box, enter flows, and then select **Flows**.
    1. In the quick menu of flow approval process in the Flow list view, click **View Details and Versions**.
    2. Click **Activate** or **Deactivate** in the row of the flow approval process version that you want to affect.
2. To activate or deactivate a flow approval process in Flow Builder, open the flow approval process to affect, and then on the button bar, click **Activate** or **Deactivate**.