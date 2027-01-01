---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19038b7657d07490cd60c5bd602d6172e9531475d8bda955aa77e7cf74472e03
title: Reassign an Orchestration Work Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_reassign_work_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_reassign_work_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21c6e28493f69a39c410cb31866bd56d80d15d53ed6fb8837dc469e537f04c7e
description: Reassign an assigned work item to a different user, group, or queue.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Reassign an Orchestration Work Item

Reassign an assigned work item to a different user, group, or queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67010e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67010e65 ">To reassign a work item</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67010e65 ">
              <ul>
                <li>Reassign Orchestration Work Items<p>OR</p>
                </li>

                <li>Manage Orchestration Runs and Work Items</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67010e65 ">To complete assigned work</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67010e65 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

You can reassign an assigned work item for an orchestration that’s still in progress.

1. In the App Launcher, find and select **Orchestration Work Items**.
2. On the All Open Work Items page, from the dropdown for the assigned work item, select **Reassign Orchestration Work Item**.
3. In the Reassign Orchestration Work Item window, select the user, group, or queue to reassign the work item to.
4. Click **Reassign Orchestration Work Item**.